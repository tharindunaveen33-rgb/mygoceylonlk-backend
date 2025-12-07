const express= require( 'express');
const {protect}=require('../middleware/authMiddleware.js');
const { createPost,getPosts,addReply} = require('../controllers/trafficPostController.js');

const router = express.Router();

router.post('/', protect, createPost); 
router.get('/', getPosts);                      // ?page=0&limit=20
router.post('/replies/:id', protect, addReply); 

module.exports = router;
