# FORM & FOUND — E-Commerce Storefront

A responsive e-commerce storefront built with React for the Module 4 milestone project. FORM & FOUND features an editorial catalogue-inspired design and uses the **Fake Store API** to fetch product data.

## Live Demo

**[Visit FORM & FOUND](https://form-and-found-ten.vercel.app)**

## Features

### Core Features
- Displays products fetched from the Fake Store API.
- Product cards show images, titles, prices and ratings.
- Individual product detail pages.
- Add products to the shopping cart.
- Increase or decrease product quantities.
- Remove products from the cart.
- Automatic subtotal and grand total calculation.
- Live cart item-count badge in the navigation.
- React Router navigation and a 404 page.
- Responsive layout for desktop, tablet and mobile.
- Loading, error and retry states.

### Additional Features
- Product category filtering.
- Product search by title.
- Price sorting.
- Cart persistence using localStorage.
- Wishlist saved in localStorage.
- Demo sign-in and registration screens.
- Local user profile and order history.
- Demo checkout experience.

*Note: Authentication, checkout and order history are front-end demonstrations using browser storage. They do not connect to a real authentication server or payment gateway.*

## Tech Stack

- **Frontend:** React 18
- **Build Tool:** Vite
- **Routing:** React Router DOM
- **State Management:** Context API and React Hooks
- **API:** Fake Store API
- **Styling:** HTML and CSS
- **Icons:** Lucide React
- **Storage:** Browser localStorage
- **Deployment:** Vercel

## API Integration

The project uses the Fake Store API:

**Base URL:** `https://fakestoreapi.com`

| Purpose | Endpoint |
|---|---|
| All products | `GET /products` |
| Single product | `GET /products/:id` |
| All categories | `GET /products/categories` |
| Products by category | `GET /products/category/:categoryName` |

API responses are handled in `src/services/api.js` and normalised for use throughout the application.

Cart and wishlist operations are managed locally using React Context and localStorage because the API does not provide persistent cart functionality.

## Getting Started

### Prerequisites
- Node.js
- npm

### Installation

Clone the repository:

```bash
git clone https://github.com/michelles1302/Milestone-Projects.git
```

Navigate to the project directory:

```bash
cd Milestone-Projects/ShopSphere
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL displayed in the terminal.

### Production Build

```bash
npm run build
```

To preview the production build:

```bash
npm run preview
```

## Project Structure

```text
ShopSphere/
├── public/
├── src/
│   ├── components/
│   ├── context/
│   ├── hooks/
│   ├── pages/
│   ├── services/
│   └── styles.css
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Deployment

The application is deployed using **Vercel**.

**Live URL:** https://form-and-found-ten.vercel.app

## Screenshots

### Desktop View
![FORM & FOUND Desktop](screenshots/desktop.png)

### Mobile View
![FORM & FOUND Mobile](screenshots/mobile.png)

## AI Usage Note

AI assistance was used during the development process for interface planning, component development, debugging and documentation. The implementation was reviewed and tested as part of the project.

## Important Note

FORM & FOUND is a student front-end project. Login, registration, checkout and order history are demonstration features that use browser localStorage. They do not process real payments or connect to a delivery service.

Do not enter real passwords or payment information.