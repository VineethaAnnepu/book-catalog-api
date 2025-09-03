const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Book title is required'],
    trim: true,
    minlength: [1, 'Title must be at least 1 character long'],
    maxlength: [200, 'Title cannot exceed 200 characters']
  },
  author: {
    type: String,
    required: [true, 'Author name is required'],
    trim: true,
    minlength: [1, 'Author name must be at least 1 character long'],
    maxlength: [100, 'Author name cannot exceed 100 characters']
  },
  genre: {
    type: String,
    required: [true, 'Genre is required'],
    trim: true,
    enum: {
      values: [
        'Fiction', 'Non-Fiction', 'Mystery', 'Romance', 'Thriller', 
        'Science Fiction', 'Fantasy', 'Biography', 'History', 'Self-Help',
        'Business', 'Technology', 'Health', 'Travel', 'Children', 'Other'
      ],
      message: 'Genre must be one of the predefined categories'
    }
  },
  price: {
    type: Number,
    required: [true, 'Price is required'],
    min: [0, 'Price cannot be negative'],
    max: [10000, 'Price cannot exceed 10000']
  },
  inStock: {
    type: Boolean,
    default: true
  },
  description: {
    type: String,
    trim: true,
    maxlength: [1000, 'Description cannot exceed 1000 characters']
  },
  publishedYear: {
    type: Number,
    min: [1000, 'Published year must be valid'],
    max: [new Date().getFullYear(), 'Published year cannot be in the future']
  },
  isbn: {
    type: String,
    trim: true,
    unique: true,
    sparse: true // Allow multiple documents without ISBN
  }
}, {
  timestamps: true
});

// Indexes for better query performance
bookSchema.index({ title: 1 });
bookSchema.index({ author: 1 });
bookSchema.index({ genre: 1 });
bookSchema.index({ price: 1 });
bookSchema.index({ inStock: 1 });

// Virtual for formatted price
bookSchema.virtual('formattedPrice').get(function() {
  return `₹${this.price}`;
});

// Ensure virtual fields are serialised
bookSchema.set('toJSON', { virtuals: true });

module.exports = mongoose.model('Book', bookSchema);
