import { useDispatch, useSelector } from 'react-redux';
import {
  filterByCategory,
  filterByPriceRange,
  resetFilters
} from './store.js';

const categories = ['All', 'Electronics', 'Fashion', 'Home', 'Travel'];
const priceRanges = ['All', 'Under 1000', '1000 to 2500', 'Above 2500'];

function App() {
  const dispatch = useDispatch();
  const { filteredItems, filters, items } = useSelector(
    (state) => state.products
  );

  return (
    <main className="app-shell">
      <section className="toolbar">
        <div>
          <p className="eyebrow">Redux Product Store</p>
          <h1>Product Filter</h1>
        </div>

        <button className="reset-button" onClick={() => dispatch(resetFilters())}>
          Reset Filters
        </button>
      </section>

      <section className="filter-panel" aria-label="Product filters">
        <label>
          Category
          <select
            value={filters.category}
            onChange={(event) => dispatch(filterByCategory(event.target.value))}
          >
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </label>

        <label>
          Price Range
          <select
            value={filters.priceRange}
            onChange={(event) =>
              dispatch(filterByPriceRange(event.target.value))
            }
          >
            {priceRanges.map((range) => (
              <option key={range} value={range}>
                {range}
              </option>
            ))}
          </select>
        </label>

        <div className="result-count">
          Showing <strong>{filteredItems.length}</strong> of{' '}
          <strong>{items.length}</strong> products
        </div>
      </section>

      <section className="product-grid" aria-label="Filtered products">
        {filteredItems.length > 0 ? (
          filteredItems.map((product) => (
            <article className="product-card" key={product.id}>
              <div>
                <span>{product.category}</span>
                <h2>{product.name}</h2>
              </div>
              <p className="price">Rs. {product.price.toLocaleString('en-IN')}</p>
              <p className="rating">Rating {product.rating}</p>
            </article>
          ))
        ) : (
          <div className="empty-state">
            <h2>No products found</h2>
            <p>Try another category or price range.</p>
          </div>
        )}
      </section>
    </main>
  );
}

export default App;
