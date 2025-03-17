const express = require("express");
const { ensureAuthenticated } = require("../../middlewares/authMiddleware");
const {
  createAssetType,
  createAssetTypes,
  getAllAssetTypes,
  getAssetTypes,
  getAssetTypeById,
  updateAssetType,
  deleteAssetType,
} = require("../../controllers/assetTypeController");

const router = express.Router();

// Create a new assetType
router.post("/", ensureAuthenticated, createAssetType);
// Create multiple assetTypes (for import purpose)
router.post("/bulk", createAssetTypes);
// Get all assetTypes
router.get("/all", ensureAuthenticated, getAllAssetTypes);
// Get all assetTypes with pagination, sorting, and search
router.get("/", ensureAuthenticated, getAssetTypes);
// Get a single assetType by ID
router.get("/:id", ensureAuthenticated, getAssetTypeById);
// Update a assetType
router.put("/:id", ensureAuthenticated, updateAssetType);
// Delete a assetType
router.delete("/:id", ensureAuthenticated, deleteAssetType);

module.exports = router;
