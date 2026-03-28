import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import ProductGrid from '../components/ProductGrid';
import CartPopup from '../components/CartPopup';
import { CATEGORIES, PRODUCTS, BANNERS } from '../data/mockData';
import '../styles/Home.css';

export default function Home({ onCheckout }) {
  const navigate = useNavigate();
  const [cart, setCart] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(1);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const filteredProducts = PRODUCTS.filter(
    (product) => selectedCategory === null || product.category === selectedCategory
  );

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
    <div className="home-page">
      <Header
        cartCount={cart.length}
        cartTotal={cartTotal}
        onCartClick={() => setIsCartOpen(true)}
      />

      <div className="banner-section">
        {BANNERS.map((banner) => (
          <div key={banner.id} className="banner">
            <img src={banner.image} alt={banner.title} />
            <div className="banner-content">
              <h2>{banner.title}</h2>
            </div>
          </div>
        ))}
      </div>

      <div className="main-container">
        <Sidebar
          categories={CATEGORIES}
          selectedCategory={selectedCategory}
          onCategorySelect={setSelectedCategory}
        />

        <div className="content-section">
          <div className="section-header">
            <h2>Featured Products</h2>
            <p>{filteredProducts.length} products found</p>
          </div>

          <ProductGrid products={filteredProducts} onAddToCart={handleAddToCart} />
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
