const express = require("express");

const router = express.Router();

// Import các route
const assetRoutes = require("./assetRoutes"); // Kiểm tra đường dẫn

// Sử dụng route
router.use("/assets", assetRoutes);

module.exports = router;
