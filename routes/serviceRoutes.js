const express = require("express");
const { protect, providerOnly } = require("../middlewares/authMiddleware");
const { getServices, createService, updateService, deleteService } = require("../controllers/serviceControllers");
const router = express.Router();

router.get("/services", protect, getServices);
router.post("/services", protect, providerOnly, createService);
router.patch("/services/:id", protect, updateService);
router.delete("/services/:id", protect, deleteService);

module.exports = router;