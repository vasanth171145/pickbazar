import { useState } from 'react';
import '../styles/CartPopup.css';

export default function CartPopup({ isOpen, cartItems, onClose, onCheckout }) {
  const [quantities, setQuantities] = useState({});

  const total = cartItems.reduce((sum, item) => {
    const quantity = quantities[item.id] || 1;
    return sum + item.price * quantity;
  }, 0);

  const handleQuantityChange = (productId, change) => {
    const currentQty = quantities[productId] || 1;
    const newQty = Math.max(1, currentQty + change);
    setQuantities({ ...quantities, [productId]: newQty });
  };

  const handleCheckout = () => {
    const itemsWithQty = cartItems.map((item) => ({
      ...item,
      quantity: quantities[item.id] || 1,
    }));
    onCheckout(itemsWithQty);
  };

  const handleRemove = (productId) => {
    // This should be handled by parent component
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="cart-popup-overlay" onClick={onClose}>
      <div className="cart-popup" onClick={(e) => e.stopPropagation()}>
        <div className="cart-popup-header">
          <h2>Shopping Cart</h2>
          <button className="close-btn" onClick={onClose}>✕</button>
        </div>

        <div className="cart-items">
          {cartItems.length > 0 ? (
            cartItems.map((item) => (
              <div key={item.id} className="cart-item">
                <img src={item.image} alt={item.name} className="cart-item-img" />
                <div className="cart-item-details">
                  <h4>{item.name}</h4>
                  <p>{item.weight}</p>
                  <p className="cart-item-price">₹{item.price.toFixed(0)}</p>
                </div>
                <div className="cart-item-controls">
                  <button
                    className="qty-btn"
                    onClick={() => handleQuantityChange(item.id, -1)}
                  >
                    −
                  </button>
                  <span className="qty">{quantities[item.id] || 1}</span>
                  <button
                    className="qty-btn"
                    onClick={() => handleQuantityChange(item.id, 1)}
                  >
                    +
                  </button>
                </div>
              </div>
            ))
          ) : (
            <p className="empty-cart">Your cart is empty</p>
          )}
        </div>

        <div className="cart-popup-footer">
          <div className="cart-total">
            <span>Total:</span>
            <span className="amount">₹{total.toFixed(0)}</span>
          </div>
          <button
            className="checkout-btn"
            onClick={handleCheckout}
            disabled={cartItems.length === 0}
          >
            Checkout
          </button>
        </div>
      </div>
    </div>
  );
}
