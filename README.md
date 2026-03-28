# PickBazar - Grocery E-commerce Application

A modern, responsive grocery e-commerce application built with **React.js** and **Vite**. The application features a product listing page, shopping cart, and checkout functionality designed to match the PickBazar reference design.

## Features

- **Home Page**: Browse products with category filtering
- **Product Listing**: Grid view of products with images, prices, and discounts
- **Shopping Cart**: Add products to cart with quantity management
- **Checkout**: Complete checkout flow with delivery address and payment method selection
- **Responsive Design**: Mobile-friendly interface
- **Mock Data**: All products and categories are managed with mock data
- **Placeholder Images**: Uses placeholder images for products and banners

## Project Structure

```
src/
├── components/
│   ├── Header.jsx           # Top navigation bar with cart
│   ├── Sidebar.jsx          # Category sidebar
│   ├── ProductCard.jsx      # Individual product card
│   ├── ProductGrid.jsx      # Grid layout for products
│   └── CartPopup.jsx        # Shopping cart popup
├── pages/
│   ├── Home.jsx             # Home/landing page
│   └── Checkout.jsx         # Checkout page
├── data/
│   └── mockData.js          # Mock products and categories
├── styles/
│   ├── Header.css           # Header styling
│   ├── Sidebar.css          # Sidebar styling
│   ├── ProductCard.css      # Product card styling
│   ├── ProductGrid.css      # Product grid styling
│   ├── CartPopup.css        # Cart popup styling
│   ├── Home.css             # Home page styling
│   └── Checkout.css         # Checkout page styling
├── App.jsx                  # Main app with routing
├── App.css                  # App root styling
├── main.jsx                 # React entry point
└── index.css                # Global styles
```

## Installation

1. Install dependencies:
```bash
npm install
```

## Running the Application

### Development Server

Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173/`

### Production Build

Build for production:
```bash
npm run build
```

### Preview Production Build

Preview the production build locally:
```bash
npm run preview
```

## Usage

1. **Browse Products**: 
   - Use the sidebar to filter products by category
   - View all products in the grid

2. **Add to Cart**:
   - Click the cart button (🛒) on any product card
   - Items are added to your shopping cart

3. **View Cart**:
   - Click the cart icon in the header with item count and total price
   - Adjust quantities or remove items
   - Click "Checkout" to proceed

4. **Checkout**:
   - Fill in delivery address details
   - Select payment method
   - Click "Place Order" to complete purchase

## Technologies Used

- **React 18**: Frontend framework
- **Vite**: Build tool and dev server
- **React Router**: Client-side routing
- **CSS3**: Styling and responsive design

## Mock Data

The application uses mock product data stored in `src/data/mockData.js` with:
- 10 product categories
- 8 sample products
- 2 sample banners

Products include:
- Product images (placeholder images)
- Pricing with discounts
- Weight/quantity information
- Category classification

## Features Implemented

✅ Responsive layout that works on desktop, tablet, and mobile
✅ Category-based product filtering
✅ Add products to cart with quantity management
✅ Shopping cart popup with quantity controls
✅ Checkout page with form validation
✅ Payment method selection
✅ Discount badges on products
✅ Price calculations with totals
✅ Smooth animations and transitions

## Browser Compatibility

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Future Enhancements

- Integration with real API
- User authentication and accounts
- Order history and tracking
- Search functionality
- Product reviews and ratings
- Wishlists
- Multiple payment gateway integration
- Real product images
- Advanced filtering and sorting

## License

This project is open source and available for personal and commercial use.

## Support

For issues or questions, please create an issue in the project repository.
