import bookRideModel from "../models/bookride.model.js";
import rideModel from "../models/ride.model.js";
import userModel from "../models/user.model.js";
import { sendMail } from "./nodemail.controller.js";

async function getBookingForDriver(bookingId, driverId) {
  const booking = await bookRideModel.findById(bookingId).populate("passengerId", "name email");
  if (!booking) {
    return { error: { status: 404, message: "Booking not found" } };
  }

  const ride = await rideModel.findById(booking.rideId);
  if (!ride) {
    return { error: { status: 404, message: "Ride not found" } };
  }

  if (ride.driverId.toString() !== driverId.toString()) {
    return { error: { status: 403, message: "Not authorized to manage this booking" } };
  }

  return { booking, ride };
}

export const createBooking = async (req, res) => {
  try {
    const { rideId, seats: seatsRaw } = req.body;
    const passengerId = req.userId;

    if (!rideId) {
      return res.status(400).json({ message: "rideId is required" });
    }

    const seatCount = Number(seatsRaw ?? 1);
    if (!Number.isInteger(seatCount) || seatCount < 1) {
      return res.status(400).json({ message: "seats must be a positive integer" });
    }

    const ride = await rideModel.findById(rideId);
    if (!ride) {
      return res.status(404).json({ message: "Ride not found" });
    }

    if (ride.driverId.toString() === passengerId.toString()) {
      return res.status(400).json({ message: "You cannot book your own ride" });
    }

    if (ride.seats < seatCount) {
      return res.status(400).json({ message: "Not enough seats available" });
    }

    const existing = await bookRideModel.findOne({
      rideId,
      passengerId,
      status: { $in: ["pending", "accepted"] },
    });
    if (existing) {
      return res.status(400).json({ message: "You already have a booking for this ride" });
    }

    const booking = await bookRideModel.create({
      rideId,
      passengerId,
      seats: seatCount,
      status: "pending",
    });

    const driver = await userModel.findById(ride.driverId);
    const passenger = await userModel.findById(passengerId);
    sendMail(
      driver?.email,
      "New booking request",
      `${passenger?.name} requested ${seatCount} seat(s) on ${ride.from} → ${ride.to}`
    ).catch(() => {});

    return res.status(201).json({
      message: "Booking request sent",
      booking,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: "Booking failed",
      error: error.message,
    });
  }
};

export const getMyBookings = async (req, res) => {
  try {
    const bookings = await bookRideModel
      .find({ passengerId: req.userId })
      .populate("rideId")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      message: "Bookings fetched successfully",
      bookings,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: "Failed to fetch bookings",
      error: error.message,
    });
  }
};

export const getDriverBookings = async (req, res) => {
  try {
    const driverId = req.userId;

    const rides = await rideModel.find({ driverId });
    const rideIds = rides.map((ride) => ride._id);

    const bookings = await bookRideModel
      .find({ rideId: { $in: rideIds } })
      .populate("rideId")
      .populate("passengerId", "name email")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      message: "Driver bookings fetched successfully",
      bookings,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: "Failed to fetch bookings",
      error: error.message,
    });
  }
};

export const acceptBooking = async (req, res) => {
  try {
    const result = await getBookingForDriver(req.params.id, req.userId);
    if (result.error) {
      return res.status(result.error.status).json({ message: result.error.message });
    }

    const { booking, ride } = result;

    if (booking.status !== "pending") {
      return res.status(400).json({ message: "Only pending bookings can be accepted" });
    }

    if (ride.seats < booking.seats) {
      return res.status(400).json({ message: "Not enough seats available" });
    }

    booking.status = "accepted";
    await booking.save();

    ride.seats -= booking.seats;
    await ride.save();

    sendMail(
      booking.passengerId?.email,
      "Booking accepted",
      `Your booking for ${ride.from} → ${ride.to} is confirmed.`
    ).catch(() => {});

    return res.status(200).json({
      message: "Booking accepted",
      booking,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: "Failed to accept booking",
      error: error.message,
    });
  }
};

export const rejectBooking = async (req, res) => {
  try {
    const result = await getBookingForDriver(req.params.id, req.userId);
    if (result.error) {
      return res.status(result.error.status).json({ message: result.error.message });
    }

    const { booking, ride } = result;

    if (booking.status !== "pending") {
      return res.status(400).json({ message: "Only pending bookings can be rejected" });
    }

    booking.status = "rejected";
    await booking.save();

    sendMail(
      booking.passengerId?.email,
      "Booking rejected",
      `Your booking for ${ride.from} → ${ride.to} was declined.`
    ).catch(() => {});

    return res.status(200).json({
      message: "Booking rejected",
      booking,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: "Failed to reject booking",
      error: error.message,
    });
  }
};
