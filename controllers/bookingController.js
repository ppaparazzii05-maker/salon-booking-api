const { bookingSchema, statusSchema } = require("../validations/bookingValidation");
const bookingService = require("../services/bookingService");

const createBooking = async (req, res) => {
  if (req.user.role !== "customer") {
    return res.status(403).json({ message: "Customers only" });
  }

  const result = bookingSchema.safeParse(req.body);
  if (!result.success) {
    return res.status(400).json({ message: result.error.issues[0].message });
  }

  const answer = await bookingService.createBooking(req.user.id, result.data);
  if (answer.status !== 201) {
    return res.status(answer.status).json({ message: answer.message });
  }

  res.status(201).json(answer.booking);
};

const getBookings = async (req, res) => {
  const bookings = await bookingService.getBookings(req.user);
  res.json(bookings);
};

const getBooking = async (req, res) => {
  const booking = await bookingService.findBooking(Number(req.params.id) || 0);
  if (!booking) {
    return res.status(404).json({ message: "Booking not found" });
  }

  const allowed =
    req.user.role === "admin" ||
    booking.customerId === req.user.id ||
    booking.providerId === req.user.id;

  if (!allowed) {
    return res.status(403).json({ message: "Not your booking" });
  }

  res.json(booking);
};

const updateStatus = async (req, res) => {
  const result = statusSchema.safeParse(req.body);
  if (!result.success) {
    return res.status(400).json({ message: result.error.issues[0].message });
  }

  const booking = await bookingService.findBooking(Number(req.params.id) || 0);
  if (!booking) {
    return res.status(404).json({ message: "Booking not found" });
  }

  if (req.user.role !== "admin" && booking.providerId !== req.user.id) {
    return res.status(403).json({ message: "Not your booking" });
  }

  const updated = await bookingService.changeStatus(booking, result.data.status);
  if (!updated) {
    return res.status(409).json({ message: "That status change is not allowed" });
  }

  res.json(updated);
};

const cancelBooking = async (req, res) => {
  const booking = await bookingService.findBooking(Number(req.params.id) || 0);
  if (!booking) {
    return res.status(404).json({ message: "Booking not found" });
  }

  const isAdmin = req.user.role === "admin";
  if (!isAdmin && booking.customerId !== req.user.id) {
    return res.status(403).json({ message: "Not your booking" });
  }

  const twoHours = 2 * 60 * 60 * 1000;
  if (!isAdmin && booking.startAt - Date.now() < twoHours) {
    return res.status(400).json({ message: "Too late to cancel" });
  }

  const cancelled = await bookingService.changeStatus(booking, "cancelled");
  if (!cancelled) {
    return res.status(409).json({ message: "This booking cannot be cancelled" });
  }

  res.json(cancelled);
};


module.exports = { createBooking , getBookings, getBooking, updateStatus,cancelBooking};