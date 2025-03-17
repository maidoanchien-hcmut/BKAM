const express = require("express");
const { ensureAuthenticated } = require("../../middlewares/authMiddleware");
const {
  createSoftware,
  createSoftwares,
  getAllSoftwares,
  getSoftwares,
  getSoftwareById,
  updateSoftware,
  deleteSoftware,
} = require("../../controllers/softwareController");

const router = express.Router();

// Create a new software
router.post("/", ensureAuthenticated, createSoftware);
// Create multiple softwares
router.post("/bulk", ensureAuthenticated, createSoftwares);
// Get all softwares
router.get("/all", ensureAuthenticated, getAllSoftwares);
// Get all softwares with pagination, sorting, and search
router.get("/", ensureAuthenticated, getSoftwares);
// Get a single software by ID
router.get("/:id", ensureAuthenticated, getSoftwareById);
// Update a software
router.put("/:id", ensureAuthenticated, updateSoftware);
// Delete a software
router.delete("/:id", ensureAuthenticated, deleteSoftware);

module.exports = router;
