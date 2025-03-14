const express = require("express");

const router = express.Router();

// Import các route
const Asset = require("./asset");
const AssetType = require("./assetType");
const Location = require("./location");
const Vendor = require("./vendor");

// Sử dụng route
router.use("/asset", Asset);
router.use("/asset-type", AssetType);
router.use("/location", Location);
router.use("/vendor", Vendor);

module.exports = router;
