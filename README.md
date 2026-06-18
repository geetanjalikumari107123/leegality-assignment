# Leegality Frontend Engineering Assessment

A responsive product listing and detail application built with React, TypeScript, and Vite using the DummyJSON Products API.

## Features

- Product listing page with a left filter panel and right product grid`n- Reusable components for filters, product cards, pagination, and status states
- Product detail route at `/product/:id`
- Dynamic category filter from `https://dummyjson.com/products/categories`
- Price range filtering with min and max inputs
- Multi-select brand filtering extracted from fetched products
- Combined filtering across category, price, and brand
- Pagination with automatic reset when filters change
- Loading, empty, and error states
- Filter persistence while navigating from listing to detail and back
- Responsive layout for desktop and mobile screens

## Setup

```bash
npm install
npm run dev
```

Open the local Vite URL shown in the terminal.

## Build

```bash
npm run build
```

## Assumptions

- Prices are shown in USD because DummyJSON returns numeric product prices without a separate currency field.
- Brand filtering is multi-select to make combined filtering more useful.
- Products are fetched with `limit=0` so client-side price and brand filters can be applied across the available catalog instead of only the current page.
- The project intentionally avoids heavy UI libraries and extra runtime dependencies.

## Architectural Decisions

- The app is split into `components`, `pages`, `lib`, and `hooks` folders so UI pieces, API access, formatting helpers, and routing concerns stay separate.
- Filters are stored in `localStorage`, which keeps the selected filters applied when navigating to a product detail page and returning to the listing page.
- Category changes use the DummyJSON category endpoint, while price and brand are applied client-side because the API does not provide native combined filters for all required fields.
- A lightweight History API router is used because the starter project did not include `react-router-dom` and the assignment can be completed without adding dependencies.

## Improvements With More Time

- Add unit tests for filter combinations and pagination reset behavior.
- Add URL query parameters for shareable filter states.
- Add skeleton loaders and product image fallback handling.
- Add sorting by price, rating, and title.
- Add a small data access layer with request caching.

