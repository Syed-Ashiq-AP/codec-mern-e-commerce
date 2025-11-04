import {
  generateRecommendations,
  getCategoryRecommendations,
  getUserRecommendations
} from '../utils/recommendations.js';

export const getProductRecommendations = async (req, res) => {
  try {
    const { productId } = req.params;
    const limit = parseInt(req.query.limit) || 5;

    let { method, recommendations } = await generateRecommendations(productId, limit);

    if (recommendations.length < limit) {
      const categoryRecs = await getCategoryRecommendations(productId, limit - recommendations.length);
      recommendations = [...recommendations, ...categoryRecs];
      if (categoryRecs.length > 0 && method === 'collaborative') {
        method = 'hybrid';
      } else if (method !== 'collaborative') {
        method = 'category';
      }
    }

    res.status(200).json({
      success: true,
      method,
      count: recommendations.length,
      recommendations
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching recommendations',
      error: error.message
    });
  }
};

export const getUserPersonalizedRecommendations = async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 8;
    const recommendations = await getUserRecommendations(req.user._id, limit);

    res.status(200).json({
      success: true,
      count: recommendations.length,
      recommendations
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching personalized recommendations',
      error: error.message
    });
  }
};

export const getTrendingProducts = async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 10;
    const { default: Product } = await import('../models/Product.js');

    const trending = await Product.find({
      active: true,
      stock: { $gt: 0 },
      'metadata.purchases': { $gt: 0 }
    })
      .sort({ 'metadata.purchases': -1, 'rating.average': -1 })
      .limit(limit)
      .select('name price images category rating metadata');

    res.status(200).json({
      success: true,
      count: trending.length,
      products: trending
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching trending products',
      error: error.message
    });
  }
};
