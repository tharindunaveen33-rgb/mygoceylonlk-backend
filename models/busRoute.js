const mongoose = require("mongoose");

const scheduleSchema = new mongoose.Schema(
  {
    firstBus: { type: String },
    lastBus: { type: String },
    frequency: { type: String },
  },
  { _id: false }
);

const busRouteSchema = new mongoose.Schema(
  {
    routeNumber: { type: String },
    startLocation: { type: String, required: true, index: true },
    endLocation: { type: String, required: true, index: true },
    stops: [{ type: String }], 
    schedule: scheduleSchema,
    description: { type: String },
    trustCount: { type: Number, default: 0 },
    fakeCount: { type: Number, default: 0 },
    reportedBy: [
      {
        user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
        vote: { type: String, enum: ["trust", "fake"] },
      },
    ],
    isHidden: { type: Boolean, default: false }, // hide when fakeCount > 20
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  },
  { timestamps: true }
);

// index for search
busRouteSchema.index({ startLocation: "text", endLocation: "text" });

module.exports = mongoose.model("BusRoute", busRouteSchema);
