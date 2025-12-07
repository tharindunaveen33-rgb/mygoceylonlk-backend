const express = require('express');
const router = express.Router();

// Import Route Files
const authRoutes = require('./authRoutes');
const disasterRoutes = require('./disasterRoutes');
const newsRoutes = require('./newsRoutes');
const busRoute = require('./busRoute');
const trafficPost = require('./trafficPost');

// Health Check
router.get('/health', (req, res) => {
  res.status(200).json({ status: 'UP', message: 'RoadGuard LK Server is operational' });
});

// Register Module Routes
router.use('/auth', authRoutes);
router.use('/disasters', disasterRoutes); // Maps to /api/v1/disasters
router.use('/news', newsRoutes);          // Maps to /api/v1/news
router.use('/bus-routes', busRoute);     // Maps to /api/v1/bus-routes
router.use('/traffic-posts', trafficPost); // Maps to /api/v1/traffic-posts

module.exports = router;