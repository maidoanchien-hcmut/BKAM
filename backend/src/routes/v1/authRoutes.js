const express = require("express");
const { register, login, logout } = require("../../controllers/authController");

const router = express.Router();

// Register a new user
router.post("/register", register);
// Login a user
router.post("/login", login);
// Logout a user
router.post("/logout", logout);

module.exports = router;
