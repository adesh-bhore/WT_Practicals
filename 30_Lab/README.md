# 30_Lab - React Redux Product Filter

This React application displays a list of products and lets users filter them by category and price range. Redux manages the product data, selected filters, filtered product list, and reset action.

## How to Run

1. Open a terminal in this folder:

   ```bash
   cd "D:\6th Sem\WT\WT Exam\30_Lab"
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open the local URL shown by Vite in the browser.

## Available Scripts

- `npm run dev` starts the Vite development server.
- `npm run build` creates a production build in the `dist` folder.
- `npm run preview` previews the production build.

## Project Details

- Product data is stored in Redux state.
- Filter actions update category and price range.
- Reducer logic calculates filtered products whenever filters change.
- Product cards update dynamically based on the selected filters.
- The reset button restores all filters and shows the full product list.

## Folder Structure

```text
30_Lab/
├── index.html
├── package.json
├── README.md
└── src/
    ├── App.jsx
    ├── main.jsx
    ├── store.js
    └── styles.css
```
