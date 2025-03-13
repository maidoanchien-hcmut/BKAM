const express = require("express");

const router = express.Router();

// Import các route
const asset = require("./asset");
const assetType = require("./assetType");
const Location = require("./location");
const Vendor = require("./vendor");

// Sử dụng route
router.use("/asset", asset);
router.use("/asset-type", assetType);
router.use("/location", Location);
router.use("/vendor", Vendor);

module.exports = router;
