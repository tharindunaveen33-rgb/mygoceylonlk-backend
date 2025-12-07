const BusRoute = require("../models/busRoute.js");

// create a new route
const createRoute = async (req, res) => {
  try {
    const {
      routeNumber,
      startLocation,
      endLocation,
      stops,
      schedule,
      description,
    } = req.body;

    if (!startLocation || !endLocation) {
      return res
        .status(400)
        .json({ message: "Start & End locations required" });
    }

    const route = await BusRoute.create({
      routeNumber,
      startLocation,
      endLocation,
      stops,
      schedule,
      description,
      createdBy: req.user._id,
    });

    res.status(201).json(route);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// get all routes
const getAllRoutes = async (req, res) => {
  try {
    const routes = await BusRoute.find({ isHidden: { $ne: true } }).sort({
      trustCount: -1,
    });

    const userId = req.user._id.toString();

    const response = routes.map((r) => {
      const obj = r.toObject();

      let voteEntry = null;

      if (userId) {
        voteEntry = r.reportedBy.find((v) => v.user.toString() === userId);
      }

      obj.hasVoted = !!voteEntry;
      obj.lastVote = voteEntry ? voteEntry.vote : null;

      // ALWAYS return createdBy
      obj.createdBy = r.createdBy ? r.createdBy.toString() : null;

      return obj;
    });

    res.json(response);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

//search routes
const searchRoutes = async (req, res) => {
  try {
    const { from, to } = req.query;

    const query = {
      isHidden: { $ne: true },
    };

    if (from) {
      query.startLocation = { $regex: from, $options: "i" };
    }
    if (to) {
      query.endLocation = { $regex: to, $options: "i" };
    }

    const routes = await BusRoute.find(query).sort({ trustCount: -1 });

    const userId = req.user?._id?.toString();

    const response = routes.map((r) => {
      const obj = r.toObject();

      let voteEntry = null;

      if (userId) {
        voteEntry = r.reportedBy.find((v) => v.user.toString() === userId);
      }

      obj.hasVoted = !!voteEntry;
      obj.lastVote = voteEntry ? voteEntry.vote : null;

      // ALWAYS return createdBy
      obj.createdBy = r.createdBy ? r.createdBy.toString() : null;
      console.log("ROUTE CREATED BY:", obj.createdBy);

      return obj;
    });

    res.json(response);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// vote route
const voteRoute = async (req, res) => {
  try {
    const { id } = req.params;
    const { type } = req.body;
    const userId = req.user._id;

    const route = await BusRoute.findById(id);
    if (!route) return res.status(404).json({ message: "Route not found" });

    if (route.reportedBy.some((v) => v.user.toString() === userId.toString())) {
      return res
        .status(400)
        .json({ message: "You already voted for this route" });
    }

    if (type === "trust") {
      route.trustCount += 1;
    } else if (type === "fake") {
      route.fakeCount += 1;
      if (route.fakeCount > 20) {
        route.isHidden = true;
      }
    } else {
      return res.status(400).json({ message: "Invalid vote type" });
    }

    // Save vote
    route.reportedBy.push({ user: userId, vote: type });
    await route.save();

    const cleanRoute = route.toObject();
    cleanRoute.lastVote = type;

    return res.json({
      message: "Vote recorded",
      route: cleanRoute,
    });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

const updateRoute = async (req, res) => {
  try {
    const { id } = req.params;

    const route = await BusRoute.findById(id);
    if (!route) return res.status(404).json({ message: "Route not found" });

    if (route.createdBy.toString() !== req.user._id.toString()) {
      return res
        .status(403)
        .json({ message: "Not authorized to update this route" });
    }

    route.routeNumber = req.body.routeNumber ?? route.routeNumber;
    route.startLocation = req.body.startLocation ?? route.startLocation;
    route.endLocation = req.body.endLocation ?? route.endLocation;
    route.stops = req.body.stops ?? route.stops;
    route.schedule = req.body.schedule ?? route.schedule;
    route.description = req.body.description ?? route.description;

    await route.save();

    res.json({ message: "Route updated", route });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

const deleteRoute = async (req, res) => {
  try {
    const { id } = req.params;

    const route = await BusRoute.findById(id);
    if (!route) return res.status(404).json({ message: "Route not found" });

    if (route.createdBy.toString() !== req.user._id.toString()) {
      return res
        .status(403)
        .json({ message: "Not authorized to delete this route" });
    }

    await route.deleteOne();

    res.json({ message: "Route deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

const getRouteById = async (req, res) => {
  try {
    const route = await BusRoute.findById(req.params.id);
    if (!route) return res.status(404).json({ message: "Route not found" });

    res.json(route);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

module.exports = {
  createRoute,
  getAllRoutes,
  searchRoutes,
  voteRoute,
  updateRoute,
  deleteRoute,
  getRouteById,
};
