import ProductCard from './ProductCard';
import '../styles/ProductGrid.css';

export default function ProductGrid({ products, onAddToCart }) {
  return (
    <div className="product-grid">
      {products.length > 0 ? (
        products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={onAddToCart}
          />
        ))
      ) : (
        <p className="no-products">No products found in this category.</p>
      )}
    </div>
  );
}
