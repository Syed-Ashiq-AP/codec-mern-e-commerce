import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import api from "../utils/api";
import "./Checkout.css";

const CheckoutForm = () => {
    const { cart } = useCart();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [shippingAddress, setShippingAddress] = useState({
        street: "",
        city: "",
        state: "",
        zipCode: "",
        country: "USA",
    });

    // Simulated card details
    const [cardDetails, setCardDetails] = useState({
        cardNumber: "",
        expiryDate: "",
        cvv: "",
        cardholderName: "",
    });

    const handleAddressChange = (e) => {
        setShippingAddress({
            ...shippingAddress,
            [e.target.name]: e.target.value,
        });
    };

    const handleCardChange = (e) => {
        let value = e.target.value;

        // Format card number with spaces
        if (e.target.name === "cardNumber") {
            value = value
                .replace(/\s/g, "")
                .replace(/(\d{4})/g, "$1 ")
                .trim();
            if (value.length > 19) return; // 16 digits + 3 spaces
        }

        // Format expiry date
        if (e.target.name === "expiryDate") {
            value = value.replace(/\D/g, "");
            if (value.length >= 2) {
                value = value.slice(0, 2) + "/" + value.slice(2, 4);
            }
            if (value.length > 5) return;
        }

        // Limit CVV to 3 digits
        if (e.target.name === "cvv") {
            value = value.replace(/\D/g, "").slice(0, 3);
        }

        setCardDetails({
            ...cardDetails,
            [e.target.name]: value,
        });
    };

    const validateCardDetails = () => {
        const cardNum = cardDetails.cardNumber.replace(/\s/g, "");
        if (cardNum.length !== 16) {
            setError("Card number must be 16 digits");
            return false;
        }

        if (cardDetails.cvv.length !== 3) {
            setError("CVV must be 3 digits");
            return false;
        }

        const [month, year] = cardDetails.expiryDate.split("/");
        if (!month || !year || month < 1 || month > 12) {
            setError("Invalid expiry date");
            return false;
        }

        if (!cardDetails.cardholderName.trim()) {
            setError("Cardholder name is required");
            return false;
        }

        return true;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        if (!validateCardDetails()) {
            return;
        }

        setLoading(true);

        try {
            // Step 1: Create checkout session (get simulated payment intent)
            const { data: sessionData } = await api.post("/checkout/session", {
                shippingAddress,
            });

            if (!sessionData.simulated) {
                setError("Simulated payment mode is not enabled on the server");
                setLoading(false);
                return;
            }

            // Simulate payment processing delay
            await new Promise((resolve) => setTimeout(resolve, 1500));

            // Step 2: Create order with simulated payment
            await api.post("/checkout/order", {
                paymentIntentId: sessionData.paymentIntentId,
                shippingAddress,
            });

            alert("Order placed successfully! (Simulated Payment)");
            navigate("/orders");
        } catch (err) {
            setError(err.response?.data?.message || "Payment failed");
        } finally {
            setLoading(false);
        }
    };

    const itemsPrice = cart?.totalPrice || 0;
    const taxPrice = itemsPrice * 0.1;
    const shippingPrice = itemsPrice > 100 ? 0 : 10;
    const totalPrice = itemsPrice + taxPrice + shippingPrice;

    return (
        <form onSubmit={handleSubmit} className="checkout-form">
            <div className="shipping-section">
                <h3>Shipping Address</h3>
                <input
                    type="text"
                    name="street"
                    placeholder="Street Address"
                    value={shippingAddress.street}
                    onChange={handleAddressChange}
                    required
                />
                <div className="address-row">
                    <input
                        type="text"
                        name="city"
                        placeholder="City"
                        value={shippingAddress.city}
                        onChange={handleAddressChange}
                        required
                    />
                    <input
                        type="text"
                        name="state"
                        placeholder="State"
                        value={shippingAddress.state}
                        onChange={handleAddressChange}
                        required
                    />
                </div>
                <div className="address-row">
                    <input
                        type="text"
                        name="zipCode"
                        placeholder="ZIP Code"
                        value={shippingAddress.zipCode}
                        onChange={handleAddressChange}
                        required
                    />
                    <input
                        type="text"
                        name="country"
                        placeholder="Country"
                        value={shippingAddress.country}
                        onChange={handleAddressChange}
                        required
                    />
                </div>
            </div>

            <div className="payment-section">
                <h3>Payment Information</h3>

                <div className="card-input-group">
                    <label>Card Number</label>
                    <input
                        type="text"
                        name="cardNumber"
                        placeholder="1234 5678 9012 3456"
                        value={cardDetails.cardNumber}
                        onChange={handleCardChange}
                        required
                    />
                </div>

                <div className="card-input-group">
                    <label>Cardholder Name</label>
                    <input
                        type="text"
                        name="cardholderName"
                        placeholder="John Doe"
                        value={cardDetails.cardholderName}
                        onChange={handleCardChange}
                        required
                    />
                </div>

                <div className="card-row">
                    <div className="card-input-group">
                        <label>Expiry Date</label>
                        <input
                            type="text"
                            name="expiryDate"
                            placeholder="MM/YY"
                            value={cardDetails.expiryDate}
                            onChange={handleCardChange}
                            required
                        />
                    </div>
                    <div className="card-input-group">
                        <label>CVV</label>
                        <input
                            type="text"
                            name="cvv"
                            placeholder="123"
                            value={cardDetails.cvv}
                            onChange={handleCardChange}
                            required
                        />
                    </div>
                </div>
            </div>

            <div className="order-summary-checkout">
                <h3>Order Summary</h3>
                <div className="summary-row">
                    <span>Items:</span>
                    <span>${itemsPrice.toFixed(2)}</span>
                </div>
                <div className="summary-row">
                    <span>Tax:</span>
                    <span>${taxPrice.toFixed(2)}</span>
                </div>
                <div className="summary-row">
                    <span>Shipping:</span>
                    <span>
                        {shippingPrice === 0
                            ? "FREE"
                            : `$${shippingPrice.toFixed(2)}`}
                    </span>
                </div>
                <div className="summary-total">
                    <span>Total:</span>
                    <span>${totalPrice.toFixed(2)}</span>
                </div>
            </div>

            {error && <div className="error-message">{error}</div>}

            <button
                type="submit"
                className="place-order-btn"
                disabled={loading}
            >
                {loading ? "Processing..." : `Pay $${totalPrice.toFixed(2)}`}
            </button>
        </form>
    );
};

const Checkout = () => {
    const { cart } = useCart();

    if (!cart || cart.items.length === 0) {
        return (
            <div className="empty-checkout">
                <h2>Your cart is empty</h2>
                <p>Add some items to proceed to checkout</p>
            </div>
        );
    }

    return (
        <div className="checkout-page">
            <h1>Checkout</h1>
            <CheckoutForm />
        </div>
    );
};

export default Checkout;
