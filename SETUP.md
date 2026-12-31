# E-Commerce Application - Full Stack Setup Guide

This is a complete full-stack e-commerce application with a React frontend and Node.js + Express.js + MongoDB backend.

## 📋 Table of Contents

- [Prerequisites](#prerequisites)
- [Project Structure](#project-structure)
- [Setup Instructions](#setup-instructions)
- [Running the Application](#running-the-application)
- [API Endpoints](#api-endpoints)
- [Database Models](#database-models)
- [Frontend Integration](#frontend-integration)

## 🚀 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18 or higher)
- **npm** (comes with Node.js)
- **MongoDB Atlas Account** (free tier available)

## 📁 Project Structure

```
e-commerce-app/
├── src/                          # Frontend source code
│   ├── components/              # React components
│   ├── contexts/                # React contexts (CartContext)
│   ├── hooks/                   # Custom hooks
│   ├── pages/                   # Page components
│   ├── types/                   # TypeScript types
│   ├── utils/                   # Utility functions (API calls)
│   ├── App.tsx                  # Main app component
│   ├── main.tsx                 # Entry point
│   └── index.css                # Global styles
├── server/                       # Backend source code
│   ├── src/
│   │   ├── models/              # Mongoose models
│   │   │   ├── Product.js
│   │   │   └── Order.js
│   │   ├── routes/              # API routes
│   │   │   ├── products.js
│   │   │   └── orders.js
│   │   ├── config/              # Configuration files
│   │   │   └── database.js
│   │   └── utils/               # Utility functions
│   │       └── fakestore.js
│   ├── scripts/                 # Scripts
│   │   └── seed.js
│   ├── .env                     # Environment variables
│   ├── .env.example             # Environment variables template
│   ├── package.json
│   └── index.js                 # Server entry point
├── public/                       # Static assets
├── package.json                  # Frontend package.json
├── vite.config.ts                # Vite configuration
├── tsconfig.json                 # TypeScript configuration
└── .gitignore                    # Git ignore file
```

## 🛠️ Setup Instructions

### 1. Clone and Navigate to Project

```bash
cd e-commerce-app
```

### 2. Install Backend Dependencies

```bash
cd server
npm install
cd ..
```

### 3. Configure Environment Variables

Copy the example environment file and configure your MongoDB connection:

```bash
cp server/.env.example server/.env
```

Edit `server/.env` and ensure your MongoDB connection string is correct:

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb+srv://hoyo:7451@cluster0.hsrxvv4.mongodb.net/e-commerce-app?retryWrites=true&w=majority
FRONTEND_URL=http://localhost:5173
```

### 4. Seed Database (Optional but Recommended)

Run the seed script to populate the database with products from Fake Store API:

```bash
cd server
npm run seed
cd ..
```

This will fetch 20 products from the Fake Store API and store them in MongoDB.

## 🎯 Running the Application

### Option 1: Run Both Servers Concurrently (Recommended)

Run both the backend and frontend servers at the same time:

```bash
npm run dev:all
```

This will:
- Start the backend server on port 5000
- Start the frontend development server on port 5173

### Option 2: Run Servers Separately

**Terminal 1 - Backend:**
```bash
cd server
npm run dev
```

**Terminal 2 - Frontend:**
```bash
npm run dev
```

### Option 3: Production Build

```bash
# Install server dependencies
cd server && npm install && cd ..

# Build both frontend and backend
npm run build:all

# Start the production server
npm start
```

## 📡 API Endpoints

### Health Check
- **GET** `/api/health` - Server health check

### Products
- **GET** `/api/products` - List all products (supports `?category=` and `?search=` query parameters)
- **GET** `/api/products/:id` - Get single product by ID
- **POST** `/api/products` - Create a new product
- **POST** `/api/products/seed` - Seed database with products from Fake Store API

### Orders
- **POST** `/api/orders` - Create an order from cart
- **GET** `/api/orders` - List all orders

## 🗄️ Database Models

### Product Schema
```javascript
{
  title: String,        // Product title
  price: Number,        // Product price
  description: String,  // Product description
  category: String,     // Product category
  image: String,        // Product image URL
  rating: {             // Product rating
    rate: Number,       // Average rating (0-5)
    count: Number       // Number of reviews
  },
  stock: Number,        // Available stock
  createdAt: Date,      // Timestamp
  updatedAt: Date       // Timestamp
}
```

### Order Schema
```javascript
{
  items: [             // Array of cart items
    {
      productId: ObjectId,
      title: String,
      price: Number,
      quantity: Number,
      image: String
    }
  ],
  totalAmount: Number,     // Total order amount
  customerName: String,    // Customer name
  customerPhone: String,   // Customer phone
  customerAddress: String, // Customer address
  status: String,          // Order status (pending/confirmed/delivered)
  createdAt: Date,         // Timestamp
  updatedAt: Date          // Timestamp
}
```

## 🎨 Frontend Integration

### API Configuration

The frontend automatically tries to connect to the backend at `http://localhost:5000/api` and falls back to the Fake Store API if the backend is unavailable.

To change the backend URL, set the environment variable:

```bash
VITE_API_URL=http://localhost:5000/api
```

### Features

- **Product Listing**: Browse products with category and search filters
- **Product Details**: View detailed product information
- **Shopping Cart**: Add/remove products with quantity management
- **Checkout**: Complete purchase with order placement
- **Order History**: View all placed orders

### Key Files Modified

- `src/utils/api.ts` - API client with fallback to Fake Store API
- `src/pages/CartPage.tsx` - Added checkout modal and form
- `src/index.css` - Added checkout modal styles

## 🔒 Security Considerations

1. **Environment Variables**: Never commit `.env` files to version control
2. **CORS**: Configure CORS to allow only your frontend domain
3. **Input Validation**: All API endpoints validate input data
4. **Error Handling**: Proper error handling throughout the application
5. **Database Connection**: MongoDB connection is established before server starts

## 📊 Testing the API

After starting the servers, you can test the API endpoints:

```bash
# Health check
curl http://localhost:5000/api/health

# Get all products
curl http://localhost:5000/api/products

# Get products by category
curl http://localhost:5000/api/products?category=jewelery

# Search products
curl http://localhost:5000/api/products?search=shirt

# Get single product
curl http://localhost:5000/api/products/1

# Create order
curl -X POST http://localhost:5000/api/orders \
  -H "Content-Type: application/json" \
  -d '{
    "items": [{"productId": 1, "title": "Test Product", "price": 10, "quantity": 2, "image": "test.jpg"}],
    "customerName": "John Doe",
    "customerPhone": "1234567890",
    "customerAddress": "123 Test St"
  }'
```

## 🐛 Troubleshooting

### MongoDB Connection Issues

If you encounter MongoDB connection errors:
1. Verify your MongoDB connection string is correct in `server/.env`
2. Ensure your MongoDB Atlas cluster is running
3. Check that your IP address is whitelisted in MongoDB Atlas

### Port Already in Use

If port 5000 or 5173 is already in use:
1. Change the port in `server/.env` (PORT=5001)
2. Change the port in `package.json` (add `--port 5174` to vite config)
3. Or kill the process using the port

### CORS Errors

If you see CORS errors:
1. Verify `FRONTEND_URL` in `server/.env` matches your frontend URL
2. Check that CORS middleware is properly configured in `server/index.js`

## 📝 Additional Notes

- The application uses TypeScript for type safety
- All API responses follow a consistent format with `success` and `data` fields
- The backend automatically falls back to Fake Store API if unavailable
- The checkout process includes form validation and error handling
- All database operations use Mongoose validation

## 🎓 Learning Resources

- [React Documentation](https://react.dev/)
- [Express.js Documentation](https://expressjs.com/)
- [MongoDB Documentation](https://www.mongodb.com/docs/)
- [Vite Documentation](https://vitejs.dev/)
- [TypeScript Documentation](https://www.typescriptlang.org/)

## 📄 License

This project is private and for educational purposes.
