const express = require('express');
const router = express.Router();
const { getNews, createNews, deleteNews, getNewsById } = require('../controllers/newsController');
const { protect } = require('../middleware/authMiddleware');

router.get('/', getNews);
router.post('/', protect, createNews);
router.delete('/:id', protect, deleteNews);
router.get('/:id', getNewsById); // <--- ADD THIS LINE

module.exports = router;