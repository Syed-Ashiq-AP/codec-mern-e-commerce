import Stripe from "stripe";
import Order from "../models/Order.js";
import Cart from "../models/Cart.js";
import Product from "../models/Product.js";
import crypto from "crypto";

const stripe = process.env.STRIPE_SECRET_KEY
    ? new Stripe(process.env.STRIPE_SECRET_KEY)
    : null;
const USE_SIMULATED_PAYMENT =
    process.env.USE_SIMULATED_PAYMENT === "true" ||
    !process.env.STRIPE_SECRET_KEY;

export const createCheckoutSession = async (req, res) => {
    try {
        const cart = await Cart.findOne({ user: req.user._id }).populate(
            "items.product"
        );

        if (!cart || cart.items.length === 0) {
            return res.status(400).json({
                success: false,
                message: "Cart is empty",
            });
        }

        for (const item of cart.items) {
            if (item.product.stock < item.quantity) {
                return res.status(400).json({
                    success: false,
                    message: `Insufficient stock for ${item.product.name}`,
                });
            }
        }

        const itemsPrice = cart.totalPrice;
        const taxPrice = itemsPrice * 0.1;
        const shippingPrice = itemsPrice > 100 ? 0 : 10;
        const totalPrice = itemsPrice + taxPrice + shippingPrice;

        if (USE_SIMULATED_PAYMENT) {
            // Simulated payment - generate a fake payment intent ID
            const simulatedPaymentIntentId =
                "sim_" + crypto.randomBytes(16).toString("hex");

            res.status(200).json({
                success: true,
                simulated: true,
                paymentIntentId: simulatedPaymentIntentId,
                amount: totalPrice,
                breakdown: {
                    itemsPrice,
                    taxPrice,
                    shippingPrice,
                    totalPrice,
                },
            });
        } else {
            // Real Stripe payment
            const paymentIntent = await stripe.paymentIntents.create({
                amount: Math.round(totalPrice * 100),
                currency: "usd",
                metadata: {
                    userId: req.user._id.toString(),
                },
            });

            res.status(200).json({
                success: true,
                clientSecret: paymentIntent.client_secret,
                amount: totalPrice,
                breakdown: {
                    itemsPrice,
                    taxPrice,
                    shippingPrice,
                    totalPrice,
                },
            });
        }
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Error creating checkout session",
            error: error.message,
        });
    }
};

export const createOrder = async (req, res) => {
    try {
        const { paymentIntentId, shippingAddress } = req.body;

        if (USE_SIMULATED_PAYMENT) {
            // Simulated payment - just verify the payment intent ID format
            if (!paymentIntentId || !paymentIntentId.startsWith("sim_")) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid simulated payment",
                });
            }
            // In simulation mode, we skip the Stripe verification
        } else {
            // Real Stripe payment verification
            const paymentIntent = await stripe.paymentIntents.retrieve(
                paymentIntentId
            );

            if (paymentIntent.status !== "succeeded") {
                return res.status(400).json({
                    success: false,
                    message: "Payment not completed",
                });
            }
        }

        const cart = await Cart.findOne({ user: req.user._id }).populate(
            "items.product"
        );

        if (!cart || cart.items.length === 0) {
            return res.status(400).json({
                success: false,
                message: "Cart is empty",
            });
        }

        const orderItems = cart.items.map((item) => ({
            product: item.product._id,
            name: item.product.name,
            quantity: item.quantity,
            price: item.price,
            image: item.product.images[0]?.url || "",
        }));

        const itemsPrice = cart.totalPrice;
        const taxPrice = itemsPrice * 0.1;
        const shippingPrice = itemsPrice > 100 ? 0 : 10;
        const totalPrice = itemsPrice + taxPrice + shippingPrice;

        // Generate order number
        const timestamp = Date.now().toString(36).toUpperCase();
        const random = Math.random().toString(36).substring(2, 7).toUpperCase();
        const orderNumber = `ORD-${timestamp}-${random}`;

        const order = new Order({
            user: req.user._id,
            orderNumber,
            items: orderItems,
            shippingAddress,
            paymentInfo: {
                method: "card",
                stripePaymentIntentId: paymentIntentId,
                status: "completed",
                paidAt: new Date(),
            },
            pricing: {
                itemsPrice,
                taxPrice,
                shippingPrice,
                totalPrice,
            },
        });

        await order.save();

        for (const item of cart.items) {
            await Product.findByIdAndUpdate(item.product._id, {
                $inc: {
                    stock: -item.quantity,
                    "metadata.purchases": item.quantity,
                },
                $set: {
                    "metadata.lastPurchased": new Date(),
                },
            });
        }

        cart.items = [];
        await cart.save();

        res.status(201).json({
            success: true,
            message: "Order created successfully",
            order,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Error creating order",
            error: error.message,
        });
    }
};

export const getOrders = async (req, res) => {
    try {
        const orders = await Order.find({ user: req.user._id })
            .sort({ createdAt: -1 })
            .populate("items.product", "name images");

        res.status(200).json({
            success: true,
            count: orders.length,
            orders,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Error fetching orders",
            error: error.message,
        });
    }
};

export const getOrder = async (req, res) => {
    try {
        const order = await Order.findById(req.params.id)
            .populate("items.product", "name images")
            .populate("user", "name email");

        if (!order) {
            return res.status(404).json({
                success: false,
                message: "Order not found",
            });
        }

        if (
            order.user._id.toString() !== req.user._id.toString() &&
            req.user.role !== "admin"
        ) {
            return res.status(403).json({
                success: false,
                message: "Not authorized to view this order",
            });
        }

        res.status(200).json({
            success: true,
            order,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Error fetching order",
            error: error.message,
        });
    }
};

export const stripeWebhook = async (req, res) => {
    const sig = req.headers["stripe-signature"];

    let event;

    try {
        event = stripe.webhooks.constructEvent(
            req.body,
            sig,
            process.env.STRIPE_WEBHOOK_SECRET
        );
    } catch (err) {
        return res.status(400).send(`Webhook Error: ${err.message}`);
    }

    switch (event.type) {
        case "payment_intent.succeeded":
            const paymentIntent = event.data.object;
            console.log("PaymentIntent succeeded:", paymentIntent.id);
            break;
        case "payment_intent.payment_failed":
            const failedPayment = event.data.object;
            console.log("PaymentIntent failed:", failedPayment.id);
            break;
        default:
            console.log(`Unhandled event type ${event.type}`);
    }

    res.json({ received: true });
};
