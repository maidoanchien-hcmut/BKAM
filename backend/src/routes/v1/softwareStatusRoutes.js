const express = require("express");
const { ensureAuthenticated } = require("../../middlewares/authMiddleware");
const {
  createSoftwareStatus,
  createSoftwareStatuses,
  getAllSoftwareStatus,
  getSoftwareStatus,
  getSoftwareStatusById,
  updateSoftwareStatus,
  deleteSoftwareStatus,
} = require("../../controllers/softwareStatusController");

const router = express.Router();

// Create a new softwareStatusOnDevice
router.post("/", ensureAuthenticated, createSoftwareStatus);
// Create multiple softwareStatusOnDevices
router.post("/bulk", ensureAuthenticated, createSoftwareStatuses);
// Get all softwareStatusOnDevices
router.get("/all", ensureAuthenticated, getAllSoftwareStatus);
// Get all softwareStatusOnDevices with pagination, sorting, and search
router.get("/", ensureAuthenticated, getSoftwareStatus);
// Get a single softwareStatusOnDevice by ID
router.get("/:id", ensureAuthenticated, getSoftwareStatusById);
// Update a softwareStatusOnDevice
router.put("/:id", ensureAuthenticated, updateSoftwareStatus);
// Delete a softwareStatusOnDevice
router.delete("/:id", ensureAuthenticated, deleteSoftwareStatus);

module.exports = router;
