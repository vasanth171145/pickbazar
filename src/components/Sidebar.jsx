import '../styles/Sidebar.css';

export default function Sidebar({ categories, selectedCategory, onCategorySelect }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-section">
        <h3>Categories</h3>
        <nav className="category-list">
          {categories.map((category) => (
            <button
              key={category.id}
              className={`category-item ${selectedCategory === category.id ? 'active' : ''}`}
              onClick={() => onCategorySelect(category.id)}
            >
              <span className="category-icon">{category.icon}</span>
              <span className="category-name">{category.name}</span>
            </button>
          ))}
        </nav>
      </div>
    </aside>
  );
}
