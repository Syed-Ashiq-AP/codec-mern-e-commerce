import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './Cart.css';

const Cart = () => {
  const { cart, loading, updateCartItem, removeFromCart } = useCart();
  const navigate = useNavigate();

  if (loading) return <div className="loading">Loading cart...</div>;

  if (!cart || cart.items.length === 0) {
    return (
      <div className="empty-cart">
        <h2>Your cart is empty</h2>
        <button onClick={() => navigate('/products')} className="shop-btn">
          Continue Shopping
        </button>
      </div>
    );
  }

  const handleQuantityChange = async (itemId, newQuantity) => {
    if (newQuantity < 1) return;
    await updateCartItem(itemId, newQuantity);
  };

  const handleRemove = async (itemId) => {
    if (window.confirm('Remove this item from cart?')) {
      await removeFromCart(itemId);
    }
  };

  return (
    <div className="cart-page">
      <h1>Shopping Cart</h1>
      
      <div className="cart-content">
        <div className="cart-items">
          {cart.items.map((item) => (
            <div key={item._id} className="cart-item">
              {item.product?.images?.[0] && (
                <img 
                  src={item.product.images[0].url} 
                  alt={item.product.name}
                  className="item-image"
                />
              )}
              
              <div className="item-details">
                <h3>{item.product?.name}</h3>
                <p className="item-price">${item.price.toFixed(2)} each</p>
                <p className="stock-info">
                  {item.product?.stock > 0 ? 'In Stock' : 'Out of Stock'}
                </p>
              </div>

              <div className="item-actions">
                <div className="quantity-control">
                  <button 
                    onClick={() => handleQuantityChange(item._id, item.quantity - 1)}
                    disabled={item.quantity <= 1}
                  >
                    -
                  </button>
                  <span>{item.quantity}</span>
                  <button 
                    onClick={() => handleQuantityChange(item._id, item.quantity + 1)}
                    disabled={item.quantity >= item.product?.stock}
                  >
                    +
                  </button>
                </div>

                <p className="item-total">
                  ${(item.price * item.quantity).toFixed(2)}
                </p>

                <button 
                  onClick={() => handleRemove(item._id)} 
                  className="remove-btn"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="cart-summary">
          <h3>Order Summary</h3>
          <div className="summary-row">
            <span>Items ({cart.totalItems}):</span>
            <span>${cart.totalPrice.toFixed(2)}</span>
          </div>
          <div className="summary-row">
            <span>Tax (10%):</span>
            <span>${(cart.totalPrice * 0.1).toFixed(2)}</span>
          </div>
          <div className="summary-row">
            <span>Shipping:</span>
            <span>{cart.totalPrice > 100 ? 'FREE' : '$10.00'}</span>
          </div>
          <div className="summary-total">
            <span>Total:</span>
            <span>${(cart.totalPrice * 1.1 + (cart.totalPrice > 100 ? 0 : 10)).toFixed(2)}</span>
          </div>
          <button 
            onClick={() => navigate('/checkout')} 
            className="checkout-btn"
          >
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;
