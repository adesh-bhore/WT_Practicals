import { configureStore, createSlice } from '@reduxjs/toolkit';

const products = [
  {
    id: 1,
    name: 'Wireless Headphones',
    category: 'Electronics',
    price: 2499,
    rating: 4.5
  },
  {
    id: 2,
    name: 'Smart Watch',
    category: 'Electronics',
    price: 3999,
    rating: 4.7
  },
  {
    id: 3,
    name: 'Cotton T-Shirt',
    category: 'Fashion',
    price: 699,
    rating: 4.2
  },
  {
    id: 4,
    name: 'Running Shoes',
    category: 'Fashion',
    price: 1899,
    rating: 4.4
  },
  {
    id: 5,
    name: 'Ceramic Coffee Mug',
    category: 'Home',
    price: 349,
    rating: 4.1
  },
  {
    id: 6,
    name: 'Desk Lamp',
    category: 'Home',
    price: 999,
    rating: 4.3
  },
  {
    id: 7,
    name: 'Backpack',
    category: 'Travel',
    price: 1299,
    rating: 4.6
  },
  {
    id: 8,
    name: 'Travel Organizer',
    category: 'Travel',
    price: 549,
    rating: 4.0
  }
];

const initialFilters = {
  category: 'All',
  priceRange: 'All'
};

function getFilteredProducts(productList, filters) {
  return productList.filter((product) => {
    const categoryMatch =
      filters.category === 'All' || product.category === filters.category;

    const priceMatch =
      filters.priceRange === 'All' ||
      (filters.priceRange === 'Under 1000' && product.price < 1000) ||
      (filters.priceRange === '1000 to 2500' &&
        product.price >= 1000 &&
        product.price <= 2500) ||
      (filters.priceRange === 'Above 2500' && product.price > 2500);

    return categoryMatch && priceMatch;
  });
}

const productSlice = createSlice({
  name: 'products',
  initialState: {
    items: products,
    filteredItems: products,
    filters: initialFilters
  },
  reducers: {
    filterByCategory(state, action) {
      state.filters.category = action.payload;
      state.filteredItems = getFilteredProducts(state.items, state.filters);
    },
    filterByPriceRange(state, action) {
      state.filters.priceRange = action.payload;
      state.filteredItems = getFilteredProducts(state.items, state.filters);
    },
    resetFilters(state) {
      state.filters = initialFilters;
      state.filteredItems = state.items;
    }
  }
});

export const { filterByCategory, filterByPriceRange, resetFilters } =
  productSlice.actions;

export const store = configureStore({
  reducer: {
    products: productSlice.reducer
  }
});
