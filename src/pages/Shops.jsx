import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import ProductGrid from '../components/ProductGrid';
import CartPopup from '../components/CartPopup';
import { CATEGORIES, PRODUCTS } from '../data/mockData';
import '../styles/Shops.css';

export default function Shops({ onCheckout }) {
  const navigate = useNavigate();
  const [cart, setCart] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const filteredProducts = selectedCategory
    ? PRODUCTS.filter((product) => product.category === selectedCategory)
    : PRODUCTS;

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
    <div className="shops-page">
      <Header
        cartCount={cart.length}
        cartTotal={cartTotal}
        onCartClick={() => setIsCartOpen(true)}
      />

      <div className="shops-container">
        <div className="shops-header">
          <h1>Shop All Products</h1>
          <p>Browse through our complete collection of {filteredProducts.length} products</p>
        </div>

        <div className="shops-content">
          <Sidebar
            categories={CATEGORIES}
            selectedCategory={selectedCategory}
            onCategorySelect={setSelectedCategory}
          />

          <div className="shops-section">
            <div className="filters-bar">
              <div className="filter-info">
                {selectedCategory && (
                  <button
                    className="clear-filter"
                    onClick={() => setSelectedCategory(null)}
                  >
                    ✕ Clear Filter
                  </button>
                )}
                <span className="product-count">{filteredProducts.length} Products</span>
              </div>
            </div>

            <ProductGrid products={filteredProducts} onAddToCart={handleAddToCart} />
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
