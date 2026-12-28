const express = require("express");
const { protect } = require("../middlewares/authMiddleware");
const { createBooking, getBookings, getBooking, updateStatus, cancelBooking } = require("../controllers/bookingController");
const router = express.Router();

router.post("/bookings", protect, createBooking);
router.get("/bookings", protect, getBookings);
router.get("/bookings/:id", protect, getBooking);
router.patch("/bookings/:id/status", protect, updateStatus);
router.delete("/bookings/:id", protect, cancelBooking);

module.exports = router;