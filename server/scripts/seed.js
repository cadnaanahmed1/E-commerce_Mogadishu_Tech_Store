import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Product from '../src/models/Product.js';
import { fetchProducts as fetchFromFakeStore } from '../src/utils/fakestore.js';

dotenv.config();

const connectDB = async () => {
  try {
    const mongoURI = process.env.MONGODB_URI;

    if (!mongoURI) {
      throw new Error('MONGODB_URI environment variable is not defined');
    }

    await mongoose.connect(mongoURI, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });

    console.log('MongoDB Connected');
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

const seedProducts = async () => {
  try {
    // Check if products already exist
    const existingCount = await Product.countDocuments();

    if (existingCount > 0) {
      console.log(`Products already seeded (${existingCount} products)`);
      process.exit(0);
    }

    console.log('Fetching products from Fake Store API...');
    const products = await fetchFromFakeStore();

    console.log(`Seeding ${products.length} products to database...`);
    const savedProducts = await Product.insertMany(products);

    console.log(`Successfully seeded ${savedProducts.length} products!`);
    process.exit(0);
  } catch (error) {
    console.error('Error seeding products:', error);
    process.exit(1);
  }
};

const main = async () => {
  await connectDB();
  await seedProducts();
};

main();
