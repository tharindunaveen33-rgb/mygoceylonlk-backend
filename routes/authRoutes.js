const express = require('express');
const router = express.Router();
const { registerUser, loginUser, getMe } = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware'); // Assuming you have this from previous steps

router.post('/signup', registerUser);
router.post('/login', loginUser);
router.get('/me', protect, getMe);

module.exports = router;