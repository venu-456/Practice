const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware'); // Import the protect middleware
const { registerUser, loginUser, getMe } = require('../controllers/userController');

router.post('/', registerUser); // Register a new user
router.post('/login', loginUser); // Login a user   
router.get('/me', protect , getMe); // Get current user data

module.exports = router;