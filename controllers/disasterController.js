const Disaster = require('../models/Disaster');
// Try to import cache, but handle failure if file is missing
let cache;
try {
  cache = require('../utils/cache');
} catch (err) {
  console.warn("⚠️ Cache module not found or failed to load. Running without cache.");
}

const CACHE_KEY = 'all_disasters';

// @desc    Get all disasters (Public)
// @route   GET /api/v1/disasters
const getDisasters = async (req, res) => {
  try {
    let results;
    let servedFromCache = false;

    // 1. Try to get from Cache (Safe Mode)
    if (cache) {
      try {
        const cachedData = cache.get(CACHE_KEY);
        if (cachedData) {
          results = cachedData;
          servedFromCache = true;
        }
      } catch (cacheErr) {
        console.error("Cache Read Error (Ignoring):", cacheErr.message);
      }
    }

    // 2. If no cache, query DB
    if (!results) {
      console.log('🐢 Serving Disasters from DB');
      results = await Disaster.find().sort({ createdAt: -1 });

      // 3. Try to save to Cache
      if (cache && results) {
        try {
          cache.set(CACHE_KEY, results);
        } catch (cacheErr) {
          console.error("Cache Write Error (Ignoring):", cacheErr.message);
        }
      }
    } else {
      console.log('⚡ Serving Disasters from Cache');
    }

    // 4. Send Response
    res.status(200).json({
      success: true,
      count: results.length,
      data: results
    });

  } catch (error) {
    // This catches DB errors (like bad Mongo URI)
    console.error("❌ CRITICAL SERVER ERROR:", error); 
    res.status(500).json({ 
      success: false, 
      message: 'Server Error: ' + error.message 
    });
  }
};

// @desc    Report a disaster
const createDisaster = async (req, res) => {
  try {
    const { title, type, severity, message, location } = req.body;

    const disaster = await Disaster.create({
      title,
      type,
      severity,
      message,
      location,
      // Handle case where req.user might be undefined if auth middleware failed
      reportedBy: req.user ? req.user.id : null 
    });

    // Invalidate Cache
    if (cache) cache.del(CACHE_KEY);

    res.status(201).json({ success: true, data: disaster });
  } catch (error) {
    console.error("Create Error:", error);
    res.status(400).json({ success: false, message: error.message });
  }
};

// @desc    Update disaster
const updateDisaster = async (req, res) => {
  try {
    const disaster = await Disaster.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    if (!disaster) return res.status(404).json({ success: false, message: 'Not found' });

    if (cache) cache.del(CACHE_KEY);

    res.status(200).json({ success: true, data: disaster });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// @desc    Delete disaster
const deleteDisaster = async (req, res) => {
  try {
    const disaster = await Disaster.findByIdAndDelete(req.params.id);
    if (!disaster) return res.status(404).json({ success: false, message: 'Not found' });

    if (cache) cache.del(CACHE_KEY);

    res.status(200).json({ success: true, data: {} });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

module.exports = {
  getDisasters,
  createDisaster,
  updateDisaster,
  deleteDisaster
};