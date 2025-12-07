const mongoose = require('mongoose');

const newsSchema = mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  image: {
    type: String, // URL to image
    required: false
  },
  body: {
    type: String,
    required: true
  },
  source: {
    type: String,
    required: true
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('News', newsSchema);