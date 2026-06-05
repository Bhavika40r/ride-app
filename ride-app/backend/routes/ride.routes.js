import express from "express";
import { authenticate } from "../middleware/auth.middleware.js";
import {
  createRide,
  listAllRides,
  getRides,
  getRideById,
  getMyRides,
} from "../controllers/ride.controller.js";

const router = express.Router();

router.post("/create", authenticate, createRide);
router.get("/", listAllRides);
router.get("/search", getRides);
router.get("/my", authenticate, getMyRides);
router.get("/get/:id", getRideById);

export default router;
