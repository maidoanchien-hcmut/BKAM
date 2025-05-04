const express = require("express");
const { ensureAuthenticated } = require("../../middlewares/authMiddleware");
const {
  createUser,
  createUsers,
  getAllUsers,
  getUsers,
  getUserById,
  updateUser,
  deleteUser,
  userList,
} = require("../../controllers/userController");

const router = express.Router();


// Get list of users, only id and name included (prevents sending sensitive data)
router.get("/list", userList)

// Create a new user
router.post("/", ensureAuthenticated, createUser);
// Create multiple users
router.post("/bulk", ensureAuthenticated, createUsers);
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
