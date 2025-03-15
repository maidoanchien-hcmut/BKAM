const express = require("express");
const { ensureAuthenticated } = require("../../middlewares/authMiddleware");
const {
  createDepartment,
  createDepartments,
  getAllDepartments,
  getDepartments,
  getDepartmentById,
  updateDepartment,
  deleteDepartment,
} = require("../../controllers/departmentController");

const router = express.Router();

// Create a new department
router.post("/", ensureAuthenticated, createDepartment);
// Create multiple departments
router.post("/bulk", ensureAuthenticated, createDepartments);
// Get all departments
router.get("/all", ensureAuthenticated, getAllDepartments);
// Get all departments with pagination, sorting, and search
router.get("/", ensureAuthenticated, getDepartments);
// Get a single department by ID
router.get("/:id", ensureAuthenticated, getDepartmentById);
// Update a department
router.put("/:id", ensureAuthenticated, updateDepartment);
// Delete a department
router.delete("/:id", ensureAuthenticated, deleteDepartment);

module.exports = router;
