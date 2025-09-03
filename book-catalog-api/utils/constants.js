// HTTP Status Codes
const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  INTERNAL_SERVER_ERROR: 500
};

// Response Messages
const MESSAGES = {
  // Success Messages
  USER_REGISTERED: 'User registered successfully',
  USER_LOGIN: 'Login successful',
  PROFILE_RETRIEVED: 'User profile retrieved successfully',
  BOOK_CREATED: 'Book created successfully',
  BOOK_UPDATED: 'Book updated successfully',
  BOOK_DELETED: 'Book deleted successfully',
  BOOKS_RETRIEVED: 'Books retrieved successfully',
  BOOK_RETRIEVED: 'Book retrieved successfully',

  // Error Messages
  USER_EXISTS: 'User with this email already exists',
  INVALID_CREDENTIALS: 'Invalid email or password',
  USER_NOT_FOUND: 'User not found',
  BOOK_NOT_FOUND: 'Book not found',
  BOOK_EXISTS: 'A book with this title and author already exists',
  ACCESS_DENIED: 'Access denied. No valid token provided.',
  TOKEN_MISSING: 'Access denied. Token is missing.',
  INVALID_TOKEN: 'Invalid token format.',
  TOKEN_EXPIRED: 'Token has expired. Please login again.',
  SERVER_ERROR: 'Internal Server Error',
  INVALID_ID: 'Invalid ID format',
  DUPLICATE_ISBN: 'A book with this ISBN already exists',
  RATE_LIMIT: 'Too many requests from this IP, please try again later.'
};

// Book Genres
const BOOK_GENRES = [
  'Fiction',
  'Non-Fiction', 
  'Mystery',
  'Romance',
  'Thriller',
  'Science Fiction',
  'Fantasy',
  'Biography',
  'History',
  'Self-Help',
  'Business',
  'Technology',
  'Health',
  'Travel',
  'Children',
  'Other'
];

// Pagination Defaults
const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 10,
  MAX_LIMIT: 50
};

// JWT Configuration
const JWT_CONFIG = {
  EXPIRES_IN: process.env.JWT_EXPIRE || '30d',
  SECRET: process.env.JWT_SECRET || 'default_jwt_secret_key'
};

module.exports = {
  HTTP_STATUS,
  MESSAGES,
  BOOK_GENRES,
  PAGINATION,
  JWT_CONFIG
};
