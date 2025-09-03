const express = require('express');
const router = express.Router();
const { registerUser, loginUser, getUserProfile } = require('../controllers/userController');
const { validateUserRegistration, validateUserLogin } = require('../middleware/validation');
const authenticateToken = require('../middleware/auth');

// @route   POST /api/users/register
// @desc    Register a new user
// @access  Public
router.post('/register', validateUserRegistration, registerUser);

// @route   POST /api/users/login
// @desc    Login user and get token
// @access  Public
router.post('/login', validateUserLogin, loginUser);

// @route   GET /api/users/profile
// @desc    Get current user profile
// @access  Private
router.get('/profile', authenticateToken, getUserProfile);

module.exports = router;
