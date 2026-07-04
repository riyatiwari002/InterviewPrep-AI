const express = require('express');
const router = express.Router();
const { signUp, login, getProfile } = require('../controllers/authController');
const authMiddleware = require('../middleware/authMiddleware');

// @route   POST /api/auth/signup
router.post('/signup', signUp);

// @route   POST /api/auth/login
router.post('/login', login);

// @route   GET /api/auth/profile
router.get('/profile', authMiddleware, getProfile);

module.exports = router;