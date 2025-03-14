const express = require("express");
const vendorController = require("../../controllers/vendorController");

const router = express.Router();

// Create a new vendor
router.post("/", vendorController.createVendor);
// Create multiple vendors
router.post("/bulk", vendorController.createVendors);
// Get all vendors
router.get("/", vendorController.getAllVendors);
// Get all vendors with pagination, sorting, and search
router.get("/paginate", vendorController.getVendors);
// Get a single vendor by ID
router.get("/:id", vendorController.getVendorById);
// Update a vendor
router.put("/:id", vendorController.updateVendor);
// Delete a vendor
router.delete("/:id", vendorController.deleteVendor);

module.exports = router;
