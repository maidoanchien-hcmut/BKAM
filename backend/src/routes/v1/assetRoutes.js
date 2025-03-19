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
  softDeleteAsset,
  copyAsset,
} = require("../../controllers/assetController");

const router = express.Router();

// Create a new asset
router.post("/", createAsset);
// Create multiple assets (for import purpose)
router.post("/bulk", createAssets);
// Get all assets
router.get("/all", getAllAssets);
// Get all assets with pagination, sorting, and search
router.get("/", getAssets);
// Get a single asset by ID
router.get("/:id", getAssetById);
// Update an asset
router.put("/:id", updateAsset);
// Delete an asset
router.delete("/:id", deleteAsset);

// Soft Delete an asset:
router.patch('/:id', softDeleteAsset);
// Create new asset through copying:
router.post('/:id', copyAsset);
module.exports = router;
