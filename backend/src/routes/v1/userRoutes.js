const express = require("express");
const { ensureAuthenticated } = require("../../middlewares/authMiddleware");
const {
  getAllUsers,
  getUsers,
  getUserById,
  updateUser,
  deleteUser,
} = require("../../controllers/userController");

const router = express.Router();

// Get all users
router.get("/all", ensureAuthenticated, getAllUsers);
// Get all users with pagination, sorting, and search
router.get("/", ensureAuthenticated, getUsers);
// Get a single user by ID
router.get("/:id", ensureAuthenticated, getUserById);
// Update a user
router.put("/:id", ensureAuthenticated, updateUser);
// Delete a user
router.delete("/:id", ensureAuthenticated, deleteUser);

module.exports = router;
