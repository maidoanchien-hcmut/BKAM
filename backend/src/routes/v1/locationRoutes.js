const express = require("express");
const { ensureAuthenticated } = require("../../middlewares/authMiddleware");
const {
  createLocation,
  createLocations,
  getAllLocations,
  getLocations,
  getLocationById,
  updateLocation,
  deleteLocation,
} = require("../../controllers/locationController");

const router = express.Router();

// Create a new location
router.post("/", ensureAuthenticated, createLocation);
// Create multiple locations
router.post("/bulk", ensureAuthenticated, createLocations);
// Get all locations
router.get("/all", ensureAuthenticated, getAllLocations);
// Get all locations with pagination, sorting, and search
router.get("/", ensureAuthenticated, getLocations);
// Get a single location by ID
router.get("/:id", ensureAuthenticated, getLocationById);
// Update a location
router.put("/:id", ensureAuthenticated, updateLocation);
// Delete a location
router.delete("/:id", ensureAuthenticated, deleteLocation);

module.exports = router;
