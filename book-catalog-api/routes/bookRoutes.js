const express = require('express');
const router = express.Router();
const {
  getAllBooks,
  getBookById,
  createBook,
  updateBook,
  deleteBook
} = require('../controllers/bookController');
const {
  validateBookCreation,
  validateBookUpdate,
  validateObjectId
} = require('../middleware/validation');
const authenticateToken = require('../middleware/auth');

// @route   GET /api/books
// @desc    Get all books with filtering and pagination
// @access  Public
router.get('/', getAllBooks);

// @route   GET /api/books/:id
// @desc    Get single book by ID
// @access  Public
router.get('/:id', validateObjectId, getBookById);

// @route   POST /api/books
// @desc    Create new book
// @access  Private (requires authentication)
router.post('/', authenticateToken, validateBookCreation, createBook);

// @route   PUT /api/books/:id
// @desc    Update book
// @access  Private (requires authentication)
router.put('/:id', authenticateToken, validateObjectId, validateBookUpdate, updateBook);

// @route   DELETE /api/books/:id
// @desc    Delete book
// @access  Private (requires authentication)
router.delete('/:id', authenticateToken, validateObjectId, deleteBook);

module.exports = router;
