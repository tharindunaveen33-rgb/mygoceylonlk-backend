const mongoose = require('mongoose');

const disasterSchema = mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  type: {
    type: String,
    enum: ['Flood', 'Rain', 'Rock Fall', 'Tornado', 'Road Block'],
    required: true
  },
  severity: {
    type: String,
    enum: ['Low', 'Medium', 'High'],
    required: true
  },
  message: {
    type: String,
    required: true
  },
  location: {
    lat: { type: Number, required: true },
    lng: { type: Number, required: true }
  },
  resolved: {
    type: Boolean,
    default: false
  },
  // Optional: Link to the user who reported it
  reportedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Disaster', disasterSchema);