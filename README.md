# KN Curly Waddle

A modern AI-powered ecommerce comparison platform scaffolded with React, SCSS, Framer Motion, GSAP, Node.js, Express and MongoDB Atlas.

## Project structure

- `frontend/` - React Vite application with UI, static mock products, motion, theme state, and routing.
- `backend/` - Express API server, MongoDB Atlas integration, JWT auth, and product/user routes.

## Key features

- AI-style search UI with modern gradients and glassmorphism
- Responsive mobile-first product discovery experience
- JWT authentication and protected route scaffolding
- Backend REST APIs for products, auth, user profile, and admin analytics
- Smooth page transitions with Framer Motion and GSAP micro-interactions
- Skeleton loaders, floating navbar, animated cards, and premium layout

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy backend environment variables:
   ```bash
   cp backend/.env.example backend/.env
   ```
3. Add your MongoDB Atlas connection string and JWT secret.
4. Optionally add your affiliate tag to `backend/.env`:
   ```bash
   AFFILIATE_TAG=your_affiliate_tag
   ```
5. Seed the starter product catalog:
   ```bash
   npm --workspace backend run seed
   ```
6. Run the app:
   ```bash
   npm run dev
   ```

## Folder breakdown

- `frontend/src/components/` - reusable UI and animation components
- `frontend/src/pages/` - landing, search, product, compare, auth, dashboard, wishlist, admin, profile
- `frontend/src/context/` - theme and auth state management
- `frontend/src/api/` - Axios client configured for REST endpoints
- `backend/models/` - MongoDB schemas for users and products
- `backend/controllers/` - request handlers for auth, products, users, and admin
- `backend/routes/` - Express router organization and protected endpoints
- `backend/middleware/` - auth guard and error response handling

## Next phases

1. UI-only MVP with static mock products
2. MongoDB Atlas integration and auth system
3. Real marketplace APIs and comparison engine
4. AI recommendation assistant and predictive pricing
5. Monetization, affiliate links, browser extension, and deployment

## Startup strategy

This scaffold can grow into a portfolio-ready SaaS product or affiliate business by adding:
- Marketplace connectors and legal affiliate aggregation
- Price drop alerts, cashback calculators, coupon scanner
- AI assistant chat, voice search, and product image search
- Admin analytics and personalized homepage
