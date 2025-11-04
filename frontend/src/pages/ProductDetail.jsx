import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../utils/api';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import './ProductDetail.css';

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [recommendations, setRecommendations] = useState([]);
  const { addToCart } = useCart();
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    fetchProduct();
    fetchRecommendations();
  }, [id]);

  const fetchProduct = async () => {
    try {
      const { data } = await api.get(`/products/${id}`);
      setProduct(data.product);
    } catch (error) {
      console.error('Error fetching product:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchRecommendations = async () => {
    try {
      const { data } = await api.get(`/recommendations/product/${id}`);
      setRecommendations(data.recommendations);
    } catch (error) {
      console.error('Error fetching recommendations:', error);
    }
  };

  const handleAddToCart = async () => {
    if (!isAuthenticated) {
      alert('Please login to add items to cart');
      return;
    }

    const result = await addToCart(product._id, quantity);
    if (result.success) {
      alert('Added to cart successfully!');
    } else {
      alert(result.message);
    }
  };

  if (loading) return <div className="loading">Loading...</div>;
  if (!product) return <div>Product not found</div>;

  const finalPrice = product.price - (product.price * product.discount / 100);

  return (
    <div className="product-detail-container">
      <div className="product-detail">
        <div className="product-images">
          {product.images && product.images.length > 0 && (
            <img src={product.images[0].url} alt={product.name} />
          )}
        </div>

        <div className="product-info">
          <h1>{product.name}</h1>
          <div className="product-rating">
            ⭐ {product.rating.average.toFixed(1)} ({product.rating.count} reviews)
          </div>
          
          <div className="product-pricing">
            {product.discount > 0 ? (
              <>
                <span className="original-price">${product.price.toFixed(2)}</span>
                <span className="final-price">${finalPrice.toFixed(2)}</span>
                <span className="discount-tag">{product.discount}% OFF</span>
              </>
            ) : (
              <span className="final-price">${product.price.toFixed(2)}</span>
            )}
          </div>

          <p className="product-description">{product.description}</p>

          <div className="product-meta">
            <p><strong>Category:</strong> {product.category}</p>
            <p><strong>Brand:</strong> {product.brand || 'N/A'}</p>
            <p><strong>Stock:</strong> {product.stock > 0 ? `${product.stock} available` : 'Out of stock'}</p>
          </div>

          {product.stock > 0 && (
            <div className="add-to-cart-section">
              <div className="quantity-selector">
                <label>Quantity:</label>
                <input
                  type="number"
                  min="1"
                  max={product.stock}
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                />
              </div>
              <button onClick={handleAddToCart} className="add-to-cart-btn">
                Add to Cart
              </button>
            </div>
          )}

          {product.reviews && product.reviews.length > 0 && (
            <div className="reviews-section">
              <h3>Reviews</h3>
              {product.reviews.slice(0, 5).map((review) => (
                <div key={review._id} className="review">
                  <div className="review-header">
                    <strong>{review.name}</strong>
                    <span>⭐ {review.rating}</span>
                  </div>
                  <p>{review.comment}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {recommendations.length > 0 && (
        <div className="recommendations-section">
          <h2>You May Also Like</h2>
          <div className="product-grid">
            {recommendations.map((rec) => (
              <Link 
                key={rec._id} 
                to={`/products/${rec._id}`} 
                className="product-card"
              >
                {rec.images && rec.images[0] && (
                  <img 
                    src={rec.images[0].url} 
                    alt={rec.name}
                    className="product-image"
                  />
                )}
                <h3>{rec.name}</h3>
                <p className="price">${rec.price.toFixed(2)}</p>
                <div className="rating">
                  ⭐ {rec.rating.average.toFixed(1)}
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetail;
