# Product Explorer Dashboard

A simple and clean Product Explorer Dashboard built using Next.js, TypeScript, and Tailwind CSS.
This project was created as part of a Front-End Developer assignment.

---

## Features

- Fetches product data from a public API
- Search products by name
- Filter products by category
- View detailed product information
- Add and remove products from favorites
- Favorites are stored using browser localStorage
- Fully responsive design

---

## Tech Stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- Fake Store API

---

## Project Structure

product-explorer/
- app/
  - page.tsx
  - products/[id]/page.tsx
- components/
  - ProductCard.tsx
  - SearchBar.tsx
  - CategoryFilter.tsx
  - FavoriteButton.tsx
- lib/
  - api.ts
- types/
  - product.ts

---

## How to Run the Project

1. Install dependencies
   npm install

2. Start the development server
   npm run dev

3. Open the browser
   http://localhost:3000

---

## How the Application Works

- Products are loaded on the home page using an API call
- Search and category filters update the UI instantly
- Clicking a product opens a dynamic details page
- Favorites are saved in localStorage and persist after refresh
- UI is built using reusable components

---

## Future Improvements

- Sorting by price
- Pagination or infinite scroll
- Dark/Light theme toggle
- Improved accessibility

---


Assignment submitted for interview evaluation.
