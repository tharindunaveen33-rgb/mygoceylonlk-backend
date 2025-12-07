const express = require('express');
const router = express.Router();
const {
  getDisasters,
  createDisaster,
  updateDisaster,
  deleteDisaster
} = require('../controllers/disasterController');

// Import Middleware
const { protect } = require('../middleware/authMiddleware');

// Public Route (High Traffic)
router.get('/', getDisasters);

// Protected Routes (Write Operations)
router.post('/', protect, createDisaster);
router.put('/:id', protect, updateDisaster);
router.delete('/:id', protect, deleteDisaster);

module.exports = router;