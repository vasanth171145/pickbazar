import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import ProductGrid from '../components/ProductGrid';
import CartPopup from '../components/CartPopup';
import { PRODUCTS } from '../data/mockData';
import '../styles/Offers.css';

export default function Offers({ onCheckout }) {
  const navigate = useNavigate();
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Filter products with discounts
  const discountedProducts = PRODUCTS.filter((product) => product.discount);

  const handleAddToCart = (product) => {
    const existingItem = cart.find((item) => item.id === product.id);
    if (existingItem) {
      setCart(
        cart.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        )
      );
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const handleCheckout = (cartItemsWithQty) => {
    onCheckout(cartItemsWithQty);
    setIsCartOpen(false);
    setCart([]);
    navigate('/checkout');
  };

  const cartTotal = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="offers-page">
      <Header
        cartCount={cart.length}
        cartTotal={cartTotal}
        onCartClick={() => setIsCartOpen(true)}
      />

      <div className="offers-container">
        <div className="offers-header">
          <div className="offers-banner">
            <h1>Special Offers & Deals</h1>
            <p>Save big on our best discounted products</p>
          </div>
        </div>

        <div className="offers-content">
          <div className="offers-stats">
            <div className="stat-card">
              <span className="stat-number">{discountedProducts.length}</span>
              <span className="stat-label">Products on Sale</span>
            </div>
            <div className="stat-card">
              <span className="stat-number">Up to 30%</span>
              <span className="stat-label">Discount</span>
            </div>
          </div>

          <div className="offers-grid-section">
            <h2>Limited Time Offers</h2>
            <ProductGrid products={discountedProducts} onAddToCart={handleAddToCart} />

            {discountedProducts.length === 0 && (
              <div className="no-offers">
                <p>No special offers available at the moment.</p>
              </div>
            )}
          </div>
        </div>
      </div>

      <CartPopup
        isOpen={isCartOpen}
        cartItems={cart}
        onClose={() => setIsCartOpen(false)}
        onCheckout={handleCheckout}
      />
    </div>
  );
}
