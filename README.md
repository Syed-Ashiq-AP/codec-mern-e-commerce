# E-Commerce Platform

A full-stack MERN e-commerce application with AI-powered product recommendations.

## Features

- **User Authentication**: JWT-based secure authentication
- **Product Catalog**: Search, filter, and browse products with advanced filtering
- **Shopping Cart**: Add items, manage quantities
- **Checkout**: Stripe payment integration with secure checkout flow
- **Admin Dashboard**: Inventory management, order tracking, and analytics
- **AI Recommendations**: Smart product suggestions using collaborative filtering
- **Responsive Design**: Mobile-friendly UI

## Tech Stack

### Backend

- Node.js + Express.js
- MongoDB + Mongoose
- JWT Authentication
- Stripe Payment Integration
- AI-powered recommendation engine

### Frontend

- React.js (Vite)
- React Router
- Context API for state management
- Stripe Elements
- Axios for API calls

### DevOps

- Docker & Docker Compose
- GitHub Actions CI/CD
- ESLint + Jest for testing

## Project Structure

```
e-commerce/
├── backend/                # Express API server
│   ├── config/            # Database configuration
│   ├── controllers/       # Route controllers
│   ├── middleware/        # Authentication & validation
│   ├── models/           # Mongoose schemas
│   ├── routes/           # API routes
│   ├── utils/            # Helper functions & AI recommendations
│   ├── tests/            # Jest tests
│   └── server.js         # Entry point
├── frontend/             # React Vite app
│   ├── src/
│   │   ├── components/  # Reusable components
│   │   ├── context/     # React Context providers
│   │   ├── pages/       # Page components
│   │   ├── utils/       # Utility functions
│   │   └── App.jsx      # Main app component
│   └── public/
├── .github/             # GitHub Actions workflows
├── docker-compose.yml   # Docker orchestration
└── README.md
```

## Getting Started

### Prerequisites

- Node.js v18 or higher
- MongoDB (local or Atlas)
- Stripe account (for payment integration)
- npm or yarn

### Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd e-commerce
   ```

2. **Backend setup**

   ```bash
   cd backend
   npm install
   ```

   Create `.env` file in backend directory:

   ```env
   PORT=5000
   NODE_ENV=development
   MONGODB_URI=mongodb://localhost:27017/ecommerce
   JWT_SECRET=your_jwt_secret_key_change_this
   JWT_EXPIRE=7d
   STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key
   STRIPE_WEBHOOK_SECRET=whsec_your_webhook_secret
   CLIENT_URL=http://localhost:5173
   ```

3. **Frontend setup**

   ```bash
   cd frontend
   npm install
   ```

   Create `.env` file in frontend directory:

   ```env
   VITE_API_URL=http://localhost:5000/api
   VITE_STRIPE_PUBLIC_KEY=pk_test_your_stripe_publishable_key
   ```

### Running the Application

**Development Mode:**

1. Start MongoDB (if running locally):

   ```bash
   mongod
   ```

2. Start backend server:

   ```bash
   cd backend
   npm run dev
   ```

3. Start frontend development server:

   ```bash
   cd frontend
   npm run dev
   ```

4. Access the application:
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:5000

**Production Mode with Docker:**

```bash
docker-compose up -d
```

Access the application at http://localhost

## API Endpoints

### Authentication

- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)
- `PUT /api/auth/profile` - Update profile (protected)
- `PUT /api/auth/password` - Update password (protected)

### Products

- `GET /api/products` - Get all products (with filters)
- `GET /api/products/:id` - Get single product
- `GET /api/products/featured` - Get featured products
- `GET /api/products/categories` - Get product categories
- `POST /api/products/:id/reviews` - Add review (protected)
- `POST /api/products` - Create product (admin)
- `PUT /api/products/:id` - Update product (admin)
- `DELETE /api/products/:id` - Delete product (admin)

### Cart

- `GET /api/cart` - Get user cart (protected)
- `POST /api/cart` - Add to cart (protected)
- `PUT /api/cart/:itemId` - Update cart item (protected)
- `DELETE /api/cart/:itemId` - Remove from cart (protected)
- `DELETE /api/cart` - Clear cart (protected)

### Checkout & Orders

- `POST /api/checkout/session` - Create checkout session (protected)
- `POST /api/checkout/order` - Create order (protected)
- `GET /api/checkout/orders` - Get user orders (protected)
- `GET /api/checkout/orders/:id` - Get single order (protected)
- `POST /api/checkout/webhook` - Stripe webhook (public)

### Admin

- `GET /api/admin/analytics` - Get dashboard analytics (admin)
- `GET /api/admin/orders` - Get all orders (admin)
- `PUT /api/admin/orders/:id` - Update order status (admin)
- `GET /api/admin/users` - Get all users (admin)
- `PUT /api/admin/users/:id` - Update user role (admin)
- `POST /api/admin/products/bulk` - Bulk upload products (admin)
- `PUT /api/admin/inventory/:id` - Update inventory (admin)

### Recommendations

- `GET /api/recommendations/product/:id` - Get product recommendations
- `GET /api/recommendations/user` - Get personalized recommendations (protected)
- `GET /api/recommendations/trending` - Get trending products

## Testing

**Run backend tests:**

```bash
cd backend
npm test
```

**Run linting:**

```bash
cd backend
npm run lint
```

## Deployment

### Heroku (Backend)

1. Create a Heroku app
2. Add MongoDB Atlas connection string
3. Set environment variables
4. Deploy:
   ```bash
   git subtree push --prefix backend heroku main
   ```

### Vercel (Frontend)

1. Import project to Vercel
2. Set root directory to `frontend`
3. Add environment variables
4. Deploy

### Docker Deployment

Build and run with Docker Compose:

```bash
docker-compose up -d --build
```

Stop services:

```bash
docker-compose down
```

## Environment Variables

### Backend (.env)

- `PORT` - Server port (default: 5000)
- `NODE_ENV` - Environment (development/production)
- `MONGODB_URI` - MongoDB connection string
- `JWT_SECRET` - Secret key for JWT
- `JWT_EXPIRE` - JWT expiration time
- `STRIPE_SECRET_KEY` - Stripe secret key
- `STRIPE_WEBHOOK_SECRET` - Stripe webhook secret
- `CLIENT_URL` - Frontend URL for CORS

### Frontend (.env)

- `VITE_API_URL` - Backend API URL
- `VITE_STRIPE_PUBLIC_KEY` - Stripe publishable key

## Features in Detail

### AI Product Recommendations

The recommendation system uses three strategies:

1. **Collaborative Filtering**: Recommends products frequently bought together
2. **Category-Based**: Suggests similar products from the same category
3. **Personalized**: User-specific recommendations based on purchase history

### Admin Dashboard

- Real-time analytics and statistics
- Order management with status tracking
- Inventory management
- User management
- Sales reports

### Payment Integration

- Secure Stripe payment processing
- Support for multiple payment methods
- Webhook integration for order status updates
- PCI-compliant payment handling

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a pull request

## License

MIT

## Support

For issues and questions, please open an issue in the GitHub repository.
