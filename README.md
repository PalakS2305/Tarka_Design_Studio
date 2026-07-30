# Orelle — E-commerce Clothing Website

A responsive clothing storefront built with React, TypeScript, Vite and Tailwind CSS.

## Tech Stack
- React 19 + TypeScript
- Vite
- Tailwind CSS v4
- React Router

## Features
- Responsive navbar with mobile menu
- Hero banner with CTA
- Products page with category filtering
- Product details page with image gallery, size/colour selection and an "Add to Cart" button (UI only, no backend)
- About and Contact pages
- Fully responsive: mobile, tablet, desktop

## Project Structure
```
src/
  components/   Navbar, Footer, Hero, ProductCard, PriceTag, ScrollToTop
  pages/        Home, Products, ProductDetails, About, Contact, NotFound
  data/         products.ts (mock product data)
  types/        product.ts (TypeScript types)
  utils/        format.ts (price formatting)
  App.tsx       routes
  index.css     Tailwind + design tokens
```

## Run Locally
```
npm install
npm run dev
```
Open the URL shown in the terminal (usually http://localhost:5173).

## Build for Production
```
npm run build
npm run preview
```

## Notes
- Product photos use Lorem Picsum placeholder images (picsum.photos) — swap the URLs in src/data/products.ts for real product photography whenever you have it.
- "Add to Cart" only updates local UI state; there is no backend/cart persistence, as specified in the brief.
