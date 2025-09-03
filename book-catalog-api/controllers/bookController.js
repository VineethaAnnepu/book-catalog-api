const Book = require('../models/Book');

// @desc    Get all books
// @route   GET /api/books
// @access  Public
const getAllBooks = async (req, res) => {
  try {
    const {
      page = 1,
      limit = 10,
      sort = 'createdAt',
      order = 'desc',
      search,
      genre,
      author,
      inStock
    } = req.query;

    // Build query object
    const query = {};

    // Add search functionality
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { author: { $regex: search, $options: 'i' } }
      ];
    }

    // Filter by genre
    if (genre) {
      query.genre = genre;
    }

    // Filter by author
    if (author) {
      query.author = { $regex: author, $options: 'i' };
    }

    // Filter by stock status
    if (inStock !== undefined) {
      query.inStock = inStock === 'true';
    }

    // Pagination
    const pageNum = Math.max(1, parseInt(page));
    const limitNum = Math.max(1, Math.min(50, parseInt(limit))); // Max 50 items per page
    const skip = (pageNum - 1) * limitNum;

    // Sorting
    const sortOrder = order === 'asc' ? 1 : -1;
    const sortObj = { [sort]: sortOrder };

    // Execute query
    const books = await Book.find(query)
      .sort(sortObj)
      .skip(skip)
      .limit(limitNum);

    // Get total count for pagination info
    const totalBooks = await Book.countDocuments(query);
    const totalPages = Math.ceil(totalBooks / limitNum);

    res.json({
      success: true,
      message: 'Books retrieved successfully',
      data: {
        books,
        pagination: {
          currentPage: pageNum,
          totalPages,
          totalBooks,
          hasNextPage: pageNum < totalPages,
          hasPrevPage: pageNum > 1
        }
      }
    });

  } catch (error) {
    console.error('Get all books error:', error);
    res.status(500).json({
      success: false,
      message: 'Error retrieving books'
    });
  }
};

// @desc    Get single book by ID
// @route   GET /api/books/:id
// @access  Public
const getBookById = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);

    if (!book) {
      return res.status(404).json({
        success: false,
        message: 'Book not found'
      });
    }

    res.json({
      success: true,
      message: 'Book retrieved successfully',
      data: { book }
    });

  } catch (error) {
    console.error('Get book by ID error:', error);

    // Handle invalid ObjectId
    if (error.kind === 'ObjectId') {
      return res.status(404).json({
        success: false,
        message: 'Book not found'
      });
    }

    res.status(500).json({
      success: false,
      message: 'Error retrieving book'
    });
  }
};

// @desc    Create new book
// @route   POST /api/books
// @access  Private
const createBook = async (req, res) => {
  try {
    const { title, author, genre, price, inStock, description, publishedYear, isbn } = req.body;

    // Check if book with same title and author already exists
    const existingBook = await Book.findOne({ 
      title: { $regex: `^${title}$`, $options: 'i' },
      author: { $regex: `^${author}$`, $options: 'i' }
    });

    if (existingBook) {
      return res.status(400).json({
        success: false,
        message: 'A book with this title and author already exists'
      });
    }

    // Create book object
    const bookData = {
      title: title.trim(),
      author: author.trim(),
      genre,
      price,
      inStock: inStock !== undefined ? inStock : true
    };

    // Add optional fields if provided
    if (description) bookData.description = description.trim();
    if (publishedYear) bookData.publishedYear = publishedYear;
    if (isbn) bookData.isbn = isbn.trim();

    const book = await Book.create(bookData);

    res.status(201).json({
      success: true,
      message: 'Book created successfully',
      data: { book }
    });

  } catch (error) {
    console.error('Create book error:', error);

    // Handle duplicate ISBN
    if (error.code === 11000 && error.keyPattern?.isbn) {
      return res.status(400).json({
        success: false,
        message: 'A book with this ISBN already exists'
      });
    }

    // Handle validation errors
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({
        success: false,
        message: messages.join(', ')
      });
    }

    res.status(500).json({
      success: false,
      message: 'Error creating book'
    });
  }
};

// @desc    Update book
// @route   PUT /api/books/:id
// @access  Private
const updateBook = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);

    if (!book) {
      return res.status(404).json({
        success: false,
        message: 'Book not found'
      });
    }

    const { title, author, genre, price, inStock, description, publishedYear, isbn } = req.body;

    // Build update object
    const updateData = {};

    if (title !== undefined) updateData.title = title.trim();
    if (author !== undefined) updateData.author = author.trim();
    if (genre !== undefined) updateData.genre = genre;
    if (price !== undefined) updateData.price = price;
    if (inStock !== undefined) updateData.inStock = inStock;
    if (description !== undefined) updateData.description = description.trim();
    if (publishedYear !== undefined) updateData.publishedYear = publishedYear;
    if (isbn !== undefined) updateData.isbn = isbn.trim();

    // Update book
    const updatedBook = await Book.findByIdAndUpdate(
      req.params.id,
      updateData,
      {
        new: true,
        runValidators: true
      }
    );

    res.json({
      success: true,
      message: 'Book updated successfully',
      data: { book: updatedBook }
    });

  } catch (error) {
    console.error('Update book error:', error);

    // Handle invalid ObjectId
    if (error.kind === 'ObjectId') {
      return res.status(404).json({
        success: false,
        message: 'Book not found'
      });
    }

    // Handle duplicate ISBN
    if (error.code === 11000 && error.keyPattern?.isbn) {
      return res.status(400).json({
        success: false,
        message: 'A book with this ISBN already exists'
      });
    }

    // Handle validation errors
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({
        success: false,
        message: messages.join(', ')
      });
    }

    res.status(500).json({
      success: false,
      message: 'Error updating book'
    });
  }
};

// @desc    Delete book
// @route   DELETE /api/books/:id
// @access  Private
const deleteBook = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);

    if (!book) {
      return res.status(404).json({
        success: false,
        message: 'Book not found'
      });
    }

    await Book.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: 'Book deleted successfully',
      data: { deletedBook: book }
    });

  } catch (error) {
    console.error('Delete book error:', error);

    // Handle invalid ObjectId
    if (error.kind === 'ObjectId') {
      return res.status(404).json({
        success: false,
        message: 'Book not found'
      });
    }

    res.status(500).json({
      success: false,
      message: 'Error deleting book'
    });
  }
};

module.exports = {
  getAllBooks,
  getBookById,
  createBook,
  updateBook,
  deleteBook
};
