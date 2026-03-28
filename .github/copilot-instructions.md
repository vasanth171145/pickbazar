# PickBazar E-commerce Application - Copilot Instructions

## Project Overview
This is a React.js grocery e-commerce application built with Vite, featuring a home page with product listing, shopping cart functionality, and checkout page - all matching the PickBazar reference design.

## Project Setup Completed
- ✅ React + Vite project initialized
- ✅ React Router for navigation installed
- ✅ Project structure created with components, pages, styles, and data folders
- ✅ All components implemented
- ✅ Mock data with products and categories configured
- ✅ Responsive CSS styling applied

## Key Components

### Components (`src/components/`)
- **Header.jsx**: Navigation bar with cart icon, item count, and total price
- **Sidebar.jsx**: Category navigation for filtering products
- **ProductCard.jsx**: Individual product display card with add to cart button
- **ProductGrid.jsx**: Grid layout for displaying all products
- **CartPopup.jsx**: Shopping cart drawer with quantity controls and checkout button

### Pages (`src/pages/`)
- **Home.jsx**: Main landing page with banners, product list, and category filtering
- **Checkout.jsx**: Checkout page with delivery form and payment method selection

### Data (`src/data/`)
- **mockData.js**: Mock products (8 items), categories (10 categories), and banners

### Styling (`src/styles/`)
- Individual CSS files for each component
- Responsive design for mobile (< 480px), tablet (< 768px), and desktop views
- Color scheme: Green (#1fab89) primary color

## Running the Application

```bash
# Install dependencies (already done)
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

Development server runs at `http://localhost:5173/`

## Features Implemented

1. **Home Page**: Categories sidebar + product grid with category filtering
2. **Product Display**: Cards showing product image, name, weight, price, and discount
3. **Add to Cart**: Button on each product card to add items to cart
4. **Cart Management**: 
   - Popup drawer on cart icon click
   - Quantity adjustment controls
   - Cart total calculation
5. **Checkout Flow**: 
   - Click checkout redirects to checkout page
   - Form for delivery address
   - Payment method selection (Card, PayPal, Cash on Delivery)
   - Order summary showing selected products
6. **Responsive Design**: 
   - Mobile-first approach
   - Sidebar hidden on mobile
   - Touch-friendly buttons and controls

## Technologies Used
- React 18
- Vite build tool
- React Router v6
- CSS3 with media queries
- No external UI library (custom CSS)

## File Locations Reference
- Main app: `src/App.jsx`
- Routes/Navigation: Uses React Router in App.jsx
- Product data: `src/data/mockData.js`
- Styling: `src/styles/*.css`

## Development Notes
- Image placeholders: Via placeholder.com
- Mock API: Hardcoded in mockData.js (can be replaced with real API calls)
- State management: React hooks (useState, useNavigate)
- No Redux/Context needed for this scope

## Next Steps (Future Enhancement)
1. Connect to real backend API
2. Add user authentication
3. Replace placeholder images with real product images
4. Add search and advanced filtering
5. Implement actual payment processing
6. Add order history and tracking
