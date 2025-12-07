const mongoose =require('mongoose');

const replySchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  message: { type: String, required: true },
  time: { type: Date, default: Date.now }
}, { _id: false });

const trafficPostSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  message: { type: String, required: true },
  allowedVehicles: [{
    type: String,
    enum: ['bike', 'car', 'van', 'lorry']
  }],
  timestamp: { type: Date, default: Date.now, index: true },
  replies: [replySchema]
});

const TrafficPost = mongoose.model('TrafficPost', trafficPostSchema);

module.exports = TrafficPost;