import '../styles/ProductCard.css';

export default function ProductCard({ product, onAddToCart }) {
  // Extract emoji from product name
  const emoji = product.name.match(/[\p{Emoji}]/u)?.[0] || '📦';
  const nameWithoutEmoji = product.name.replace(/[\p{Emoji}]\s*/u, '').trim();

  return (
    <div className="product-card">
      {product.discount && (
        <div className="discount-badge">{product.discount}%</div>
      )}
      <div className="product-image">
        <img src={product.image} alt={product.name} />
        <div className="emoji-overlay">{emoji}</div>
      </div>
      <div className="product-info">
        <h3 className="product-name">{nameWithoutEmoji}</h3>
        <p className="product-weight">{product.weight}</p>
        <div className="product-price-section">
          <div className="prices">
            <span className="current-price">₹{product.price.toFixed(0)}</span>
            {product.originalPrice > product.price && (
              <span className="original-price">₹{product.originalPrice.toFixed(0)}</span>
            )}
          </div>
          <button
            className="add-to-cart-btn"
            onClick={() => onAddToCart(product)}
            title="Add to Cart"
          >
            <span>🛒</span>
          </button>
        </div>
      </div>
    </div>
  );
}
