# Mini E-Commerce Product Cart

A modern, fully functional e-commerce shopping cart application built with React and Tailwind CSS. This project demonstrates product listing, filtering, searching, and cart management with real-time stock updates.

## Features

- **Product Listing**: Display 20 products across 5 categories (Beauty, Furniture, Groceries, Smartphones, Sports)
- **Search Functionality**: Search products by name in real-time
- **Category Filter**: Filter products by category using dropdown menu
- **Price Sorting**: Sort products by price (Low to High / High to Low)
- **Shopping Cart**: Add/remove products and manage quantities
- **Stock Management**: Real-time stock updates with out-of-stock indicators
- **Indian Rupees Conversion**: All prices displayed in Indian Rupees (₹) with automatic USD to INR conversion
- **Responsive Design**: Fully responsive UI built with Tailwind CSS
- **Smooth Animations**: 0.5-second slide-up animation for product cards on load
- **Local Storage**: Cart persists across browser sessions
- **Real API Integration**: Fetches products from dummyjson.com API

## Tech Stack

- **Frontend**: React 19 (Functional Components)
- **Styling**: Tailwind CSS + CSS Modules
- **Icons**: React Icons (Font Awesome)
- **HTTP Client**: Axios
- **Build Tool**: Vite
- **Package Manager**: npm

## Installation

1. Clone or navigate to the project directory:
```bash
cd Mini_E_Commerce_Product_Cart
```

2. Install dependencies:
```bash
npm install
```

## Running the Project

Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173/`

## Build for Production

```bash
npm run build
```

## Project Structure

```
Mini_E_Commerce_Product_Cart/
├── src/
│   ├── components/
│   │   ├── Header/          # Header with logo and cart button
│   │   ├── FilterSearch/    # Search, category filter, and price sort
│   │   ├── ProductListing/  # Main product display with categories
│   │   ├── ProductCard/     # Individual product card component
│   │   └── Cart/            # Shopping cart with checkout summary
│   ├── context/
│   │   └── CartContext.jsx  # Global cart state management
│   ├── App.jsx              # Main application component
│   ├── main.jsx             # Application entry point
│   └── index.css            # Global styles with Tailwind directives
├── public/                  # Static assets
├── package.json             # Project dependencies
├── vite.config.js           # Vite configuration
├── tailwind.config.js       # Tailwind CSS configuration
├── postcss.config.js        # PostCSS configuration
└── README.md                # This file
```

## Key Features Explained

### Product Categories
- Beauty (Cosmetics, Fragrances)
- Furniture (Home & Kitchen)
- Groceries (Food Items)
- Smartphones (Mobile Devices)
- Sports (Sports Equipment)

### Cart Management
- Add products to cart with quantity control
- Remove products from cart
- Update quantities with +/- buttons
- View total items and prices in Indian Rupees
- Real-time stock availability check
- Out-of-stock products show with light color and disabled button

### Price Display
All prices are automatically converted from USD to Indian Rupees (₹) with exchange rate: 1 USD = 83 INR

## API Integration

Products are fetched from [dummyjson.com](https://dummyjson.com/products) API:
- 4 products per category
- Total 20 products displayed
- Real-time stock information
- Product images and details

## Browser Compatibility

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Notes

- No backend required - uses mocked API data
- Cart data persists in browser's localStorage
- All prices displayed in Indian Rupees (₹)
- Stock limits enforced - cannot exceed available quantity
- Responsive design for mobile, tablet, and desktop

## Author

Built with React and Tailwind CSS for modern e-commerce shopping experience.
