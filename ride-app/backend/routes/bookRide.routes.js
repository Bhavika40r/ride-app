import express from "express";

import { authenticate } from "../middleware/auth.middleware.js";
import {
  createBooking,
  getMyBookings,
  getDriverBookings,
  acceptBooking,
  rejectBooking,
} from "../controllers/bookride.controller.js";

const router = express.Router();

router.post("/create", authenticate, createBooking);
router.get("/my", authenticate, getMyBookings);
router.get("/driver", authenticate, getDriverBookings);

router.patch("/:id/accept", authenticate, acceptBooking);
router.patch("/:id/reject", authenticate, rejectBooking);

export default router;