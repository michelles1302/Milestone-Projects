# FORM & FOUND — E-Commerce Storefront

A responsive React e-commerce front end built for the Module 4 milestone project. FORM & FOUND uses an editorial catalogue-inspired interface and the **Fake Store API** for live product data.

## Features

### Core milestone requirements
- Fetches the product catalogue from `GET https://fakestoreapi.com/products`.
- Product cards display the product image, title, price and rating.
- Loading, error and retry states while products are fetched.
- Product detail routes at `/product/:id`, fetched from the single-product endpoint.
- Add products to the cart from listing cards and product detail pages.
- Cart quantity increase/decrease, remove item, item subtotal and grand total.
- Live cart item-count badge in the navigation.
- React Router navigation and a 404 page.
- Responsive layouts for desktop, tablet and mobile.

### Additional features
- Category filter populated using `GET /products/categories`.
- Live title search and price sorting.
- Cart persistence using localStorage.
- Wishlist saved in localStorage.
- Demo sign-in and registration screens, local profile, demo checkout and order history. These are front-end demonstrations only; there is no authentication server or payment integration.

## Tech stack
- React 18 and functional components
- Vite
- React Router DOM
- Context API and React hooks (`useState`, `useEffect`, `useMemo`)
- Fake Store API
- Plain CSS
- Lucide React icons
- Browser localStorage for cart, wishlist and demo account/order data

## API integration

Base URL: `https://fakestoreapi.com`

| Purpose | Endpoint |
|---|---|
| All products | `GET /products` |
| Single product | `GET /products/:id` |
| All categories | `GET /products/categories` |
| Products by category | `GET /products/category/:categoryName` |

The API response is normalised in `src/services/api.js` so the UI can consistently use the image URL and numeric rating. Fake Store API does not persist cart operations. The cart is therefore managed locally with React Context and localStorage.

## Run locally

Requirements: Node.js and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

Create a production build:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Project structure

```text
src/
  components/   Reusable product cards, layout and UI states
  context/      Cart, wishlist, account and toast state
  hooks/        Product data hook
  pages/        Home, shop, product, cart and supporting pages
  services/     Fake Store API requests and response normalisation
  styles.css    Responsive application styles
```

## Deployment

The project includes `vercel.json` for SPA route rewrites. Import the public GitHub repository into Vercel, keep the default Vite settings (`npm run build`, output directory `dist`), and deploy. Add the final live URL here after deployment.

**Live URL:** _Add after deployment._

## Screenshots

Add genuine desktop and mobile screenshots after running the project:

- `screenshots/desktop.png`
- `screenshots/mobile.png`

## AI usage note

AI assistance was used to help plan the interface, scaffold components, debug code and prepare documentation. The project should be reviewed and understood by the student before submission.

## Important note

This is a student front-end demonstration. Login, checkout and order history are stored locally in the browser and do not connect to a real account, payment gateway or delivery service. Do not enter real passwords or payment information.
