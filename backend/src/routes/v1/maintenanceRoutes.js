const express = require("express");
const { ensureAuthenticated } = require("../../middlewares/authMiddleware");
const {
  createMaintenance,
  createMaintenances,
  getAllMaintenances,
  getMaintenances,
  getMaintenanceById,
  updateMaintenance,
  deleteMaintenance,
} = require("../../controllers/maintenanceController");

const router = express.Router();

// Create a new maintenance
router.post("/", ensureAuthenticated, createMaintenance);
// Create multiple maintenances
router.post("/bulk", ensureAuthenticated, createMaintenances);
// Get all maintenances
router.get("/all", ensureAuthenticated, getAllMaintenances);
// Get all maintenances with pagination, sorting, and search
router.get("/", ensureAuthenticated, getMaintenances);
// Get a single maintenance by ID
router.get("/:id", ensureAuthenticated, getMaintenanceById);
// Update a maintenance
router.put("/:id", ensureAuthenticated, updateMaintenance);
// Delete a maintenance
router.delete("/:id", ensureAuthenticated, deleteMaintenance);

module.exports = router;
