import rideModel from "../models/ride.model.js";

export const createRide = async (req, res) => {
  try {
    const { from, to, date, time, seats, price } = req.body;

    if (!from || !to || !date || !time || seats == null || price == null) {
      return res.status(400).json({ message: "All ride fields are required" });
    }

    const ride = new rideModel({
      from: from.trim().toLowerCase(),
      to: to.trim().toLowerCase(),
      date,
      time,
      seats: Number(seats),
      price: Number(price),
      driverId: req.userId,
    });

    await ride.save();

    return res.status(201).json({ message: "Ride created successfully", ride });
  } catch (error) {
    return res.status(500).json({ message: "Failed to create ride", error: error.message });
  }
};

export const listAllRides = async (req, res) => {
  try {
    const rides = await rideModel
      .find({ seats: { $gt: 0 } })
      .populate("driverId", "name email")
      .sort({ date: 1 });

    return res.status(200).json({ message: "All rides fetched successfully", rides });
  } catch (error) {
    return res.status(500).json({ message: "Failed to fetch rides", error: error.message });
  }
};

export const getRides = async (req, res) => {
  try {
    const { from, to, date } = req.query;

    if (!from || !to || !date) {
      return res.status(400).json({ message: "from, to, and date are required" });
    }

    const start = new Date(date);
    const end = new Date(date);
    end.setDate(end.getDate() + 1);

    const rides = await rideModel
      .find({
        from: from.trim().toLowerCase(),
        to: to.trim().toLowerCase(),
        date: { $gte: start, $lt: end },
        seats: { $gt: 0 },
      })
      .populate("driverId", "name email");

    return res.status(200).json({ message: "Rides fetched successfully", rides });
  } catch (error) {
    return res.status(500).json({ message: "Failed to fetch rides", error: error.message });
  }
};

export const getRideById = async (req, res) => {
  try {
    const { id } = req.params;
    const ride = await rideModel.findById(id).populate("driverId", "name email");

    if (!ride) {
      return res.status(404).json({ message: "Ride not found" });
    }

    return res.status(200).json({ message: "Ride fetched successfully", ride });
  } catch (error) {
    return res.status(500).json({ message: "Failed to fetch ride", error: error.message });
  }
};

export const getMyRides = async (req, res) => {
  try {
    const rides = await rideModel
      .find({ driverId: req.userId })
      .sort({ date: 1 });

    return res.status(200).json({ message: "Your rides fetched successfully", rides });
  } catch (error) {
    return res.status(500).json({ message: "Failed to fetch your rides", error: error.message });
  }
};
