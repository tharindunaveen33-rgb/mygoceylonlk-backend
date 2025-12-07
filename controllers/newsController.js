const News = require('../models/News');
const cache = require('../utils/cache');

const CACHE_KEY = 'all_news';

// @desc    Get all news
// @route   GET /api/v1/news
// @access  Public
const getNews = async (req, res) => {
  try {
    // Step 1: Check Cache
    const cachedNews = cache.get(CACHE_KEY);

    if (cachedNews) {
      console.log('⚡ Serving News from Cache');
      return res.status(200).json({
        success: true,
        count: cachedNews.length,
        data: cachedNews
      });
    }

    // Step 2: DB Query
    console.log('🐢 Serving News from DB');
    const news = await News.find().sort({ createdAt: -1 });

    // Step 3: Set Cache
    cache.set(CACHE_KEY, news);

    res.status(200).json({
      success: true,
      count: news.length,
      data: news
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Create news
// @route   POST /api/v1/news
// @access  Private (Admin)
const createNews = async (req, res) => {
  try {
    const { title, image, body, source } = req.body;

    const news = await News.create({
      title,
      image,
      body,
      source
    });

    // Invalidate Cache on write
    cache.del(CACHE_KEY);

    res.status(201).json({ success: true, data: news });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// @desc    Delete news
// @route   DELETE /api/v1/news/:id
// @access  Private (Admin)
const deleteNews = async (req, res) => {
  try {
    const news = await News.findByIdAndDelete(req.params.id);

    if (!news) {
      return res.status(404).json({ success: false, message: 'News item not found' });
    }

    // Invalidate Cache on delete
    cache.del(CACHE_KEY);

    res.status(200).json({ success: true, data: {} });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// @desc    Get single news item
// @route   GET /api/v1/news/:id
// @access  Public
const getNewsById = async (req, res) => {
  try {
    // Try to get from cache first (optional optimization)
    // For now, direct DB fetch is fine for single items
    const newsItem = await News.findById(req.params.id);

    if (!newsItem) {
      return res.status(404).json({ success: false, message: 'News item not found' });
    }

    res.status(200).json({ success: true, data: newsItem });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { getNews, createNews, deleteNews, getNewsById };