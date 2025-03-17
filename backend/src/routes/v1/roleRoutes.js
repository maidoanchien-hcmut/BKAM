const express = require("express");
const { ensureAuthenticated } = require("../../middlewares/authMiddleware");
const {
  createRole,
  createRoles,
  getAllRoles,
  getRoles,
  getRoleById,
  updateRole,
  deleteRole,
} = require("../../controllers/roleController");

const router = express.Router();

// Create a new role
router.post("/", ensureAuthenticated, createRole);
// Create multiple roles
router.post("/bulk", ensureAuthenticated, createRoles);
// Get all roles
router.get("/all", ensureAuthenticated, getAllRoles);
// Get all roles with pagination, sorting, and search
router.get("/", ensureAuthenticated, getRoles);
// Get a single role by ID
router.get("/:id", ensureAuthenticated, getRoleById);
// Update a role
router.put("/:id", ensureAuthenticated, updateRole);
// Delete a role
router.delete("/:id", ensureAuthenticated, deleteRole);

module.exports = router;
