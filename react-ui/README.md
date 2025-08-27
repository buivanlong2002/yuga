# YugaStore React UI

Modern React frontend for YugaStore e-commerce application built with Vite and Ant Design.

## 🚀 Features

- **Modern React 18** with Vite for fast development
- **React Router** for navigation
- **Ant Design 5** for beautiful and responsive UI components
- **Service Layer Architecture** for clean API communication
- **JWT Authentication** with localStorage
- **Shopping Cart** functionality
- **Product Catalog** with search and filtering
- **User Registration & Login**
- **Checkout Process**
- **Full Screen Design** with modern layout

## 📦 Dependencies

- React 18.2.0
- React Router DOM 6.3.0
- Ant Design 5.12.0
- Ant Design Icons 5.2.0
- Axios 1.4.0
- Vite 5.0.8

## 🏗️ Architecture

### Service Layer Pattern
The application uses a service layer pattern to separate API communication from UI components:

```
src/
├── services/
│   ├── api.js              # Base API configuration
│   ├── authService.js      # Authentication operations
│   ├── productService.js   # Product management
│   ├── cartService.js      # Shopping cart operations
│   ├── checkoutService.js  # Order processing
│   └── index.js           # Service exports
├── components/
│   ├── Navbar.jsx
│   ├── Home.jsx
│   ├── Products.jsx
│   ├── ProductDetail.jsx
│   ├── Cart.jsx
│   ├── Login.jsx
│   ├── Register.jsx
│   └── Checkout.jsx
└── App.jsx
```

## 🛠️ Development

### Prerequisites
- Node.js 16+
- npm or yarn

### Installation
```bash
cd react-ui
npm install
```

### Start Development Server
```bash
npm run dev
```

The application will be available at: http://localhost:3000

### Build for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

## 🔧 Configuration

### API Proxy
The application is configured to proxy API requests to the API Gateway:

```javascript
// vite.config.js
server: {
  proxy: {
    '/api': {
      target: 'http://localhost:8081',
      changeOrigin: true,
      secure: false,
    }
  }
}
```

### Environment Variables
Create a `.env` file for environment-specific configuration:

```env
VITE_API_BASE_URL=http://localhost:8081
VITE_APP_NAME=YugaStore
```

## 📱 Components

### Core Components
- **App.jsx** - Main application component with Ant Design Layout
- **Navbar.jsx** - Fixed header with navigation and user menu
- **Home.jsx** - Landing page with carousel and statistics
- **Products.jsx** - Product catalog with search and filtering
- **ProductDetail.jsx** - Individual product view with details
- **Cart.jsx** - Shopping cart management
- **Login.jsx** - User authentication form
- **Register.jsx** - User registration form
- **Checkout.jsx** - Order processing with steps

### Features
- **Responsive Design** - Works on desktop, tablet, and mobile
- **Modern UI** - Beautiful Ant Design components
- **Authentication** - JWT-based login/logout with dropdown menu
- **Product Search** - Search by name and description
- **Category Filtering** - Filter products by category
- **Cart Management** - Add, remove, update quantities
- **Order Processing** - Complete checkout flow with steps
- **Full Screen Layout** - Modern full-screen design

## 🔌 Services Architecture

### API Service (`api.js`)
- **Purpose**: Base axios configuration with interceptors
- **Features**:
  - Automatic token injection
  - Error handling
  - Request/response interceptors
  - 401 handling (auto logout)

### Auth Service (`authService.js`)
- **Purpose**: Authentication and user management
- **Methods**:
  - `login(credentials)` - User login
  - `register(userData)` - User registration
  - `validateToken(token)` - Token validation
  - `logout()` - User logout
  - `isAuthenticated()` - Check auth status
  - `getCurrentUser()` - Get current user info

### Product Service (`productService.js`)
- **Purpose**: Product catalog management
- **Methods**:
  - `getAllProducts()` - Get all products
  - `getProductById(id)` - Get product details
  - `searchProducts(query)` - Search products
  - `getProductsByCategory(category)` - Filter by category
  - `getPopularProducts()` - Get popular products

### Cart Service (`cartService.js`)
- **Purpose**: Shopping cart operations
- **Methods**:
  - `getCart(userId)` - Get user's cart
  - `addToCart(userId, productData)` - Add item to cart
  - `updateQuantity(userId, productId, quantity)` - Update quantity
  - `removeFromCart(userId, productId)` - Remove item
  - `clearCart(userId)` - Clear entire cart
  - `calculateCartTotal(items)` - Calculate total

### Checkout Service (`checkoutService.js`)
- **Purpose**: Order processing
- **Methods**:
  - `processCheckout(checkoutData)` - Process order
  - `getUserOrders(userId)` - Get user's orders
  - `validateCheckoutData(data)` - Validate order data
  - `formatOrderData(cartItems, shippingInfo)` - Format data

## 🔌 API Integration

The frontend communicates with the following microservices through the API Gateway:

- **Products Service** - Product catalog and details
- **Cart Service** - Shopping cart management
- **Checkout Service** - Order processing
- **Login Service** - Authentication and user management

### API Endpoints Used
```
GET    /api/products          - Get all products
GET    /api/products/:id      - Get product details
GET    /api/cart/:userId      - Get user's cart
POST   /api/cart/:userId/add  - Add item to cart
PUT    /api/cart/:userId/update - Update cart item
DELETE /api/cart/:userId/remove - Remove cart item
POST   /api/checkout/process  - Process order
POST   /api/auth/login        - User login
POST   /api/auth/register     - User registration
```

## 🎨 UI Design

### Ant Design Components Used
- **Layout** - Main application structure
- **Menu** - Navigation menu
- **Card** - Product and content cards
- **Button** - Action buttons
- **Form** - Input forms with validation
- **Input** - Text inputs and search
- **Select** - Dropdown selections
- **Table** - Data tables
- **Modal** - Popup dialogs
- **Message** - Toast notifications
- **Alert** - Status messages
- **Spin** - Loading indicators
- **Empty** - Empty state components
- **Steps** - Progress indicators
- **Rate** - Star ratings
- **Tag** - Category and status tags
- **Statistic** - Number displays
- **Carousel** - Image sliders

### Design Features
- **Modern Aesthetics** - Clean and professional design
- **Responsive Grid** - Adaptive layout for all screen sizes
- **Consistent Spacing** - Uniform margins and padding
- **Color Scheme** - Professional blue and gray palette
- **Typography** - Clear and readable text hierarchy
- **Icons** - Meaningful iconography throughout
- **Animations** - Smooth transitions and hover effects

## 🔐 Authentication

- **JWT tokens** stored in localStorage
- **Automatic token validation**
- **Protected routes** for authenticated users
- **User dropdown menu** with logout functionality
- **Form validation** with Ant Design rules

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Static Hosting
The built files in `dist/` can be deployed to:
- Netlify
- Vercel
- GitHub Pages
- AWS S3
- Any static hosting service

### Environment Configuration
Update the API base URL in production:
```javascript
// Update vite.config.js proxy or use environment variables
VITE_API_BASE_URL=https://your-api-gateway-url.com
```

## 📝 Development Notes

### Service Layer Benefits
- **Separation of Concerns** - API logic separated from UI
- **Reusability** - Services can be used across components
- **Maintainability** - Easy to update API calls
- **Error Handling** - Centralized error handling
- **Testing** - Services can be tested independently

### Ant Design Benefits
- **Professional UI** - Enterprise-grade components
- **Responsive Design** - Built-in responsive features
- **Accessibility** - WCAG compliant components
- **Customization** - Easy theme customization
- **Performance** - Optimized for speed
- **TypeScript** - Full TypeScript support

### State Management
- Uses React hooks for local state
- localStorage for persistent data (tokens, user info)
- No external state management library needed for current scope

### Error Handling
- Centralized error handling in services
- User-friendly error messages with Ant Design Alert
- Loading states for better UX

### Performance
- Vite for fast development and optimized builds
- Ant Design optimized components
- Image optimization (placeholder images used)
- Lazy loading ready for implementation

## 🔄 Next Steps

- [ ] Add image upload for products
- [ ] Implement user profile management
- [ ] Add order history
- [ ] Implement payment integration
- [ ] Add admin dashboard
- [ ] Implement real-time notifications
- [ ] Add product reviews and ratings
- [ ] Implement wishlist functionality
- [ ] Add service caching
- [ ] Implement service worker for offline support
- [ ] Add dark mode theme
- [ ] Implement internationalization (i18n)
- [ ] Add advanced filtering and sorting
- [ ] Implement product comparison
- [ ] Add social media sharing
