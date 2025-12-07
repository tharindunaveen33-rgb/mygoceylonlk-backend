const express = require ('express');
const { protect} =require('../middleware/authMiddleware.js');
const {
  createRoute,
  getAllRoutes,
  searchRoutes,
  voteRoute,
  updateRoute,
  deleteRoute,
  getRouteById,

} = require('../controllers/busRouteController.js');

const router = express.Router();

router.post('/', protect, createRoute);
router.get('/', getAllRoutes);
router.get('/search', searchRoutes);          
router.post('/vote/:id', protect, voteRoute);
router.put('/:id', protect, updateRoute);
router.delete('/:id', protect, deleteRoute);
router.get('/:id', getRouteById);  
   

module.exports = router;
