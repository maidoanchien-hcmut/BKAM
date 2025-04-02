const { Sequelize, Op } = require("sequelize");
const db = require("../models");
const { now } = require("sequelize/lib/utils");
const Asset = db.Asset;
const AssetType = db.AssetType;
const Location = db.Location;
const Vendor = db.Vendor;

// Create a new asset
exports.createAsset = async (req, res) => {
  try {
    const {
      Asset_Name,
      Asset_Type_ID,
      Vendor_ID,
      Location_ID,
      Purchase_Date,
      Warranty_Expiration,
      Status,
      Created_By,
    } = req.body;
    const asset = await Asset.create({
      Asset_Name,
      Asset_Type_ID,
      Vendor_ID,
      Location_ID,
      Purchase_Date,
      Warranty_Expiration,
      Status,
      Created_At: new Date(),
      Created_By,
      Last_Modified: new Date(),
      Last_Modified_By: Created_By,
      isActive: true,
    });
    res.status(201).json(asset);
  } catch (error) {
    console.log(db);
    res.status(500).json({ error: error.message });
  }
};

// Create multiple assets
exports.createAssets = async (req, res) => {
  try {
    const assets = await Asset.bulkCreate(req.body);
    res.status(201).json(assets);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get all assets
exports.getAllAssets = async (req, res) => {
  try {
    const assets = await Asset.findAll({
      where: { isActive: true },
      include: [
        { model: AssetType, attributes: ['Asset_Type_Name'] },
        { model: Vendor, attributes: ['Vendor_Name'] },
        { model: Location, attributes: ['Location_Name'] },
      ],
    });
    res.status(200).json(assets);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get all assets with pagination, sorting, and search
exports.getAssets = async (req, res) => {
  try {
    let {
      search = "",
      sortBy = "Asset_ID",
      order = "ASC",
      page = 1,
      limit = 10,
    } = req.query;

    // Ensure sorting field is valid
    const validSortFields = [
      "Asset_ID",
      "Asset_Name",
      "Asset_Type_ID",
      "Vendor_ID",
      "Location_ID",
      "Purchase_Date",
      "Warranty_Expiration",
      "Status",
    ];
    if (!validSortFields.includes(sortBy)) {
      return res.status(400).json({ message: "Invalid sort field" });
    }

    // Ensure order is valid
    order = order.toUpperCase();
    if (!["ASC", "DESC"].includes(order)) {
      return res
        .status(400)
        .json({ message: "Invalid order type. Use ASC or DESC" });
    }

    // Convert page and limit to numbers
    page = parseInt(page, 10);
    limit = parseInt(limit, 10);
    if (isNaN(page) || page < 1) page = 1;
    if (isNaN(limit) || limit < 1) limit = 10;

    // Calculate offset (skip records)
    const offset = (page - 1) * limit;

    const searchCondition = search
      ? {
        [Op.or]: [
          Sequelize.where(
            Sequelize.fn("LOWER", Sequelize.col("Asset_Name")),
            "LIKE",
            `%${search.toLowerCase()}%`
          ),
          Sequelize.where(
            Sequelize.fn("LOWER", Sequelize.col("Status")),
            "LIKE",
            `%${search.toLowerCase()}%`
          ),
        ],
      }
      : {};

    // Fetch assets with pagination, sorting, and search
    const { count, rows } = await Asset.findAndCountAll({
      where: { ...searchCondition, isActive: true },
      order: [[sortBy, order]],
      limit,
      offset,
    });

    // Send paginated response
    res.status(200).json({
      totalRecords: count,
      totalPages: Math.ceil(count / limit),
      currentPage: page,
      pageSize: limit,
      assets: rows,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get a single asset by ID
exports.getAssetById = async (req, res) => {
  try {
    const { id } = req.params;
    // const asset = await Asset.findByPk(id);
    const asset = await Asset.findOne({
      where: { Asset_Id: id, isActive: true },
      include: [
        { model: AssetType, attributes: ['Asset_Type_Name'] },
        { model: Vendor, attributes: ['Vendor_Name'] },
        { model: Location, attributes: ['Location_Name'] },
      ],
    });
    if (!asset) return res.status(404).json({ message: "Asset not found" });
    res.status(200).json(asset);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Update a asset
exports.updateAsset = async (req, res) => {
  try {
    const { id } = req.params;
    const {
      Asset_Name,
      Asset_Type_ID,
      Vendor_ID,
      Location_ID,
      Purchase_Date,
      Warranty_Expiration,
      Status,
      Last_Modified_By,
    } = req.body;
    const asset = await Asset.findByPk(id, {
      where: { isActive: true },
    });
    if (!asset) return res.status(404).json({ message: "Asset not found" });

    await asset.update({
      Asset_Name,
      Asset_Type_ID,
      Vendor_ID,
      Location_ID,
      Purchase_Date,
      Warranty_Expiration,
      Status,
      Last_Modified: new Date(),
      Last_Modified_By,
    });
    res.status(200).json(asset);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Delete a asset
exports.deleteAsset = async (req, res) => {
  try {
    const { id } = req.params;
    const asset = await Asset.findByPk(id);
    if (!asset) return res.status(404).json({ message: "Asset not found" });

    await asset.destroy();
    res.status(200).json({ message: "Asset deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Soft delete a asset
exports.softDeleteAsset = async (req, res) => {
  try {
    const { id } = req.params;
    const asset = await Asset.findByPk(id);
    if (!asset) return res.status(404).json({ message: "Asset not found" });

    await asset.update({
      isActive: false,
    });
    res.status(200).json({ message: "Asset deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.copyAsset = async (req, res) => {
  try {
    const { id } = req.params;
    console.log('ID nhận được:', id);
    const asset = await Asset.findByPk(id);
    console.log('Tài sản gốc:', asset);
    console.log(`Tổng số tài sản: ${await Asset.count()}`);
    if (!asset) return res.status(404).json({ message: "Asset not found" });

    const copyData = {
      Asset_Name: asset.Asset_Name + ' (Copy)',
      Asset_Type_ID: asset.Asset_Type_ID,
      Vendor_ID: asset.Vendor_ID,
      Location_ID: asset.Location_ID,
      Purchase_Date: asset.Purchase_Date,
      Warranty_Expiration: asset.Warranty_Expiration,
      Status: asset.Status,
      Created_At: new Date(),
      Created_By: asset.Created_By,
      Last_Modified: new Date(),
      Last_Modified_By: asset.Last_Modified_By,
      isActive: asset.isActive,
    };
    console.log('Dữ liệu bản sao:', copyData);
    const copy = await Asset.create(copyData);
    console.log('Bản sao đã tạo:', copy);
    res.status(201).json(copy);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
