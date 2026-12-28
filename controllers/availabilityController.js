const { availabilitySchema, slotsSchema } = require("../validations/availabilityValidation");
const availabilityService = require("../services/availabilityService");

const setAvailability = async (req, res) => {
  const providerId = Number(req.params.id);
  if (req.user.role !== "admin" && req.user.id !== providerId) {
    return res.status(403).json({ message: "Not allowed" });
  }

  const result = availabilitySchema.safeParse(req.body);
  if (!result.success) {
    return res.status(400).json({ message: result.error.issues[0].message });
  }

  const availability = await availabilityService.setAvailability(providerId, result.data);
  res.json(availability);
};

const getSlots = async (req, res) => {
  const providerId = Number(req.params.id);
  const result = slotsSchema.safeParse(req.query);
  if (!providerId || !result.success) {
    return res.status(400).json({ message: "Use a valid id and date (YYYY-MM-DD)" });
  }

  const slots = await availabilityService.getFreeSlots(providerId, result.data.date);
  res.json({ date: result.data.date, slots });
};

module.exports = { setAvailability, getSlots };