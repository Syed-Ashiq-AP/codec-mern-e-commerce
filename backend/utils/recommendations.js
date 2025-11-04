import Order from '../models/Order.js';
import Product from '../models/Product.js';

const generateRecommendations = async (productId, limit = 5) => {
  try {
    const ordersWithProduct = await Order.find({
      'items.product': productId,
      'paymentInfo.status': 'completed'
    }).select('items');

    if (ordersWithProduct.length === 0) {
      return { method: 'fallback', recommendations: [] };
    }

    const coProductIds = {};
    ordersWithProduct.forEach(order => {
      order.items.forEach(item => {
        const id = item.product.toString();
        if (id !== productId.toString()) {
          coProductIds[id] = (coProductIds[id] || 0) + 1;
        }
      });
    });

    const sortedProducts = Object.entries(coProductIds)
      .sort((a, b) => b[1] - a[1])
      .slice(0, limit)
      .map(([id]) => id);

    const recommendations = await Product.find({
      _id: { $in: sortedProducts },
      active: true,
      stock: { $gt: 0 }
    }).select('name price images category rating');

    return { method: 'collaborative', recommendations };
  } catch (error) {
    console.error('Error generating recommendations:', error);
    return { method: 'error', recommendations: [] };
  }
};

const getCategoryRecommendations = async (productId, limit = 5) => {
  try {
    const product = await Product.findById(productId);
    if (!product) return [];

    const recommendations = await Product.find({
      category: product.category,
      _id: { $ne: productId },
      active: true,
      stock: { $gt: 0 }
    })
      .sort({ 'rating.average': -1, 'metadata.purchases': -1 })
      .limit(limit)
      .select('name price images category rating');

    return recommendations;
  } catch (error) {
    console.error('Error getting category recommendations:', error);
    return [];
  }
};

const getUserRecommendations = async (userId, limit = 8) => {
  try {
    const userOrders = await Order.find({
      user: userId,
      'paymentInfo.status': 'completed'
    }).select('items');

    if (userOrders.length === 0) {
      return await Product.find({ active: true, stock: { $gt: 0 } })
        .sort({ 'metadata.purchases': -1, 'rating.average': -1 })
        .limit(limit)
        .select('name price images category rating');
    }

    const purchasedProductIds = new Set();
    const categories = new Set();
    
    userOrders.forEach(order => {
      order.items.forEach(item => {
        purchasedProductIds.add(item.product.toString());
      });
    });

    const purchasedProducts = await Product.find({
      _id: { $in: Array.from(purchasedProductIds) }
    }).select('category');
    
    purchasedProducts.forEach(p => categories.add(p.category));

    const recommendations = await Product.find({
      category: { $in: Array.from(categories) },
      _id: { $nin: Array.from(purchasedProductIds) },
      active: true,
      stock: { $gt: 0 }
    })
      .sort({ 'rating.average': -1, 'metadata.purchases': -1 })
      .limit(limit)
      .select('name price images category rating');

    return recommendations;
  } catch (error) {
    console.error('Error getting user recommendations:', error);
    return [];
  }
};

export { generateRecommendations, getCategoryRecommendations, getUserRecommendations };
