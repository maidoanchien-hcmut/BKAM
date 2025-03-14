const express = require("express");

const router = express.Router();

// Import các route
const roleRoutes = require("./roleRoutes");
const vendorRoutes = require("./vendorRoutes");

// Sử dụng route
router.use("/role", roleRoutes);
router.use("/vendor", vendorRoutes);

module.exports = router;
