const TrafficPost = require('../models/trafficPost.js');
// create a new traffic post
const createPost = async (req, res) => {
  try {
    const { message, allowedVehicles } = req.body;

    if (!message || !allowedVehicles?.length) {
      return res.status(400).json({ message: 'Message & at least one vehicle required' });
    }

    const post = await TrafficPost.create({
      userId: req.user._id,
      message,
      allowedVehicles
    });

    res.status(201).json(post);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};
// get traffic posts with pagination
const getPosts = async (req, res) => {
  try {
    const page = Number(req.query.page) || 0;
    const limit = Number(req.query.limit) || 20;

    const posts = await TrafficPost
      .find()
      .sort({ timestamp: -1 })
      .skip(page * limit)
      .limit(limit)
      .populate('userId', 'name')
      .populate('replies.userId', 'name');

    res.json(posts);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};
// add a reply to a traffic post
const addReply = async (req, res) => {
  try {
    const { id } = req.params;
    const { message } = req.body;

    const post = await TrafficPost.findById(id);
    if (!post) return res.status(404).json({ message: 'Post not found' });

    post.replies.push({ userId: req.user._id, message });
    await post.save();

    res.json({ message: 'Reply added', post });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};


module.exports = {
  createPost,
  getPosts,
  addReply
};