const express = require("express");
const { protect } = require("../middlewares/authMiddleware");
const { setAvailability,getSlots } = require("../controllers/availabilityController");
const router = express.Router();

router.put("/providers/:id/availability", protect, setAvailability);
router.get("/providers/:id/slots", protect , getSlots)

module.exports = router;