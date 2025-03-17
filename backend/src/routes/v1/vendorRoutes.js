const express = require("express");
const { ensureAuthenticated } = require("../../middlewares/authMiddleware");
const {
  createVendor,
  createVendors,
  getAllVendors,
  getVendors,
  getVendorById,
  updateVendor,
  deleteVendor,
} = require("../../controllers/vendorController");

const router = express.Router();

// Create a new vendor
router.post("/", ensureAuthenticated, createVendor);
// Create multiple vendors (for import purpose)
router.post("/bulk", createVendors);
// Get all vendors
router.get("/all", ensureAuthenticated, getAllVendors);
// Get all vendors with pagination, sorting, and search
router.get("/", ensureAuthenticated, getVendors);
// Get a single vendor by ID
router.get("/:id", ensureAuthenticated, getVendorById);
// Update a vendor
router.put("/:id", ensureAuthenticated, updateVendor);
// Delete a vendor
router.delete("/:id", ensureAuthenticated, deleteVendor);

module.exports = router;
