const express = require("express");
const roleController = require("../../controllers/roleController");

const router = express.Router();

// Create a new role
router.post("/", roleController.createRole);
// Create multiple roles
router.post("/bulk", roleController.createRoles);
// Get all roles
router.get("/", roleController.getAllRoles);
// Get all roles with pagination, sorting, and search
router.get("/paginate", roleController.getRoles);
// Get a single role by ID
router.get("/:id", roleController.getRoleById);
// Update a role
router.put("/:id", roleController.updateRole);
// Delete a role
router.delete("/:id", roleController.deleteRole);

module.exports = router;
