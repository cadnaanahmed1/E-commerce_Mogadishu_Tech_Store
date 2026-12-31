import express from 'express';
import Product from '../models/Product.js';
import { fetchProducts as fetchFromFakeStore } from '../utils/fakestore.js';

const router = express.Router();

// GET /api/health - Health check
router.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'Server is running' });
});

// GET /api/products - List products with optional filtering
router.get('/', async (req, res) => {
  try {
    const { category, search } = req.query;

    let query = {};

    // Filter by category
    if (category) {
      query.category = category;
    }

    // Search in title and description
    if (search) {
      query.$text = { $search: search };
    }

    const products = await Product.find(query).sort({ createdAt: -1 });

    res.json({
      success: true,
      count: products.length,
      data: products
    });
  } catch (error) {
    console.error('Error fetching products:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching products',
      error: error.message
    });
  }
});

// GET /api/products/:id - Get single product
router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }

    res.json({
      success: true,
      data: product
    });
  } catch (error) {
    console.error('Error fetching product:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching product',
      error: error.message
    });
  }
});

// POST /api/products - Create product
router.post('/', async (req, res) => {
  try {
    const product = new Product(req.body);

    const savedProduct = await product.save();

    res.status(201).json({
      success: true,
      message: 'Product created successfully',
      data: savedProduct
    });
  } catch (error) {
    console.error('Error creating product:', error);
    res.status(400).json({
      success: false,
      message: 'Error creating product',
      error: error.message
    });
  }
});

// POST /api/products/seed - Seed products from Fake Store API
router.post('/seed', async (req, res) => {
  try {
    // Check if products already exist
    const existingCount = await Product.countDocuments();

    if (existingCount > 0) {
      return res.status(200).json({
        success: true,
        message: 'Products already seeded',
        count: existingCount
      });
    }

    // Fetch products from Fake Store API
    const products = await fetchFromFakeStore();

    // Insert into database
    const savedProducts = await Product.insertMany(products);

    res.status(201).json({
      success: true,
      message: 'Products seeded successfully',
      count: savedProducts.length
    });
  } catch (error) {
    console.error('Error seeding products:', error);
    res.status(500).json({
      success: false,
      message: 'Error seeding products',
      error: error.message
    });
  }
});

export default router;
