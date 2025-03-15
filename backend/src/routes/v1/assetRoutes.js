const express = require("express");
const { ensureAuthenticated } = require("../../middlewares/authMiddleware");
const {
  createAsset,
  createAssets,
  getAllAssets,
  getAssets,
  getAssetById,
  updateAsset,
  deleteAsset,
} = require("../../controllers/assetController");

const router = express.Router();

// Create a new asset
router.post("/", ensureAuthenticated, createAsset);
// Create multiple assets
router.post("/bulk", ensureAuthenticated, createAssets);
// Get all assets
router.get("/all", ensureAuthenticated, getAllAssets);
// Get all assets with pagination, sorting, and search
router.get("/", ensureAuthenticated, getAssets);
// Get a single asset by ID
router.get("/:id", ensureAuthenticated, getAssetById);
// Update a asset
router.put("/:id", ensureAuthenticated, updateAsset);
// Delete a asset
router.delete("/:id", ensureAuthenticated, deleteAsset);

module.exports = router;
