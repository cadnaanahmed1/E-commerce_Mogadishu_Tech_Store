import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Title is required'],
    trim: true,
    maxlength: [100, 'Title cannot exceed 100 characters']
  },
  price: {
    type: Number,
    required: [true, 'Price is required'],
    min: [0, 'Price cannot be negative']
  },
  description: {
    type: String,
    required: [true, 'Description is required'],
    maxlength: [1000, 'Description cannot exceed 1000 characters']
  },
  category: {
    type: String,
    required: [true, 'Category is required'],
    trim: true
  },
  image: {
    type: String,
    required: [true, 'Image URL is required']
  },
  rating: {
    rate: {
      type: Number,
      required: [true, 'Rating rate is required'],
      min: [0, 'Rate cannot be negative'],
      max: [5, 'Rate cannot exceed 5']
    },
    count: {
      type: Number,
      required: [true, 'Rating count is required'],
      min: [0, 'Count cannot be negative']
    }
  },
  stock: {
    type: Number,
    default: 0,
    min: [0, 'Stock cannot be negative']
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true } // the storefront reads `id`, not `_id`
});

// Index for faster queries
productSchema.index({ category: 1 });
productSchema.index({ title: 'text', description: 'text' });

const Product = mongoose.model('Product', productSchema);

export default Product;
