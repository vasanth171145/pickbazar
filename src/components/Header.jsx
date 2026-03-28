import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/Header.css';

export default function Header({ cartCount, cartTotal, onCartClick }) {
  const navigate = useNavigate();
  const [showDrawer, setShowDrawer] = useState(false);

  return (
    <header className="header">
      <div className="header-container">
        <div className="logo" onClick={() => navigate('/')} style={{ cursor: 'pointer' }}>
          <span className="logo-icon">🛒</span>
          <h1>PickBazar</h1>
        </div>

        <nav className="navbar">
          <a onClick={() => navigate('/')}>Home</a>
          <a onClick={() => navigate('/shops')}>Shops</a>
          <a onClick={() => navigate('/offers')}>Offers</a>
          <a onClick={() => navigate('/contact')}>Contact</a>
          <a onClick={() => navigate('/orders')}>My Orders</a>
          <div className="nav-dropdown">
            <button>Pages ▼</button>
            <div className="dropdown-menu">
              <a onClick={() => navigate('/shops')}>All Products</a>
              <a onClick={() => navigate('/offers')}>Special Offers</a>
              <a onClick={() => navigate('/contact')}>Contact Us</a>
              <a onClick={() => navigate('/orders')}>Order History</a>
            </div>
          </div>
        </nav>

        <div className="header-actions">
          <button className="search-btn">
            <span>🔍</span>
          </button>
          <button className="auth-btn">Join</button>
          <button className="seller-btn">Become a Seller</button>
          <button className="cart-btn" onClick={onCartClick}>
            <span className="cart-icon">🛍️</span>
            <span className="cart-badge">{cartCount}</span>
            <span className="cart-total">₹{cartTotal.toFixed(0)}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
