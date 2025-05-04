const express = require("express");

const router = express.Router();

// Import các route
const roleRoutes = require("./roleRoutes");
const vendorRoutes = require("./vendorRoutes");
const locationRoutes = require("./locationRoutes");
const assetTypeRoutes = require("./assetTypeRoutes");
const assetRoutes = require("./assetRoutes");
const departmentRoutes = require("./departmentRoutes");
const softwareRoutes = require("./softwareRoutes");
const maintenanceRoutes = require("./maintenanceRoutes");
const softwareStatusRoutes = require("./softwareStatusRoutes");
const userRoutes = require("./userRoutes");
const authRoutes = require("./authRoutes");

// Sử dụng route
router.use("/role", roleRoutes);
router.use("/vendor", vendorRoutes);
router.use("/location", locationRoutes);
router.use("/asset-type", assetTypeRoutes);
router.use("/asset", assetRoutes);
router.use("/department", departmentRoutes);
router.use("/software", softwareRoutes);
router.use("/maintenance", maintenanceRoutes);
router.use("/software-status", softwareStatusRoutes);
router.use("/user", userRoutes);
router.use("/auth", authRoutes);
router.use("/incidents-maintenances", require("./incidentRoutes"));

module.exports = router;
