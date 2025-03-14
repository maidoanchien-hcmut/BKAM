const sequelize = require("../config/db");
const { Sequelize } = require("sequelize");

const db = {};
db.sequelize = sequelize;
db.Sequelize = Sequelize;

db.assetType = require("../models/assetType")(sequelize, Sequelize);

// exports.getAssetTypes = async (req, res) => {
//     try {
//         const assetTypes = await db.assetType.findAll();
//         res.json(assetTypes);
//     } catch (error) {
//         res.status(500).json({ error: error.message });
//     }
// }

exports.getAssetTypes = async (req, res) => {
  try {
    console.log(page, limit);
    page = parseInt(page) || 1;
    limit = parseInt(limit) || 10;
    const offset = (page - 1) * limit;

    const { count, rows: assetTypes } = await db.assetType.findAndCountAll({
      // where: { isActive: true }, // Filter active assets
      limit,
      offset,
    });

    res.json({
      totalItems: count,
      totalPages: Math.ceil(count / limit),
      currentPage: page,
      assetTypes,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.createAssetType = async (req, res) => {
  try {
    const assetType = await db.assetType.create(req.body);
    res.status(201).json(assetType);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.createManyAssetTypes = async (req, res) => {
  try {
    const assetTypes = await db.assetType.bulkCreate(req.body);
    res.status(201).json(assetTypes);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.getAssetType = async (req, res) => {
  try {
    const assetType = await db.assetType.findByPk(req.params.assetTypeId);
    if (assetType) {
      res.json(assetType);
    } else {
      res.status(404).json({ error: "Asset type not found" });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.updateAssetType = async (req, res) => {
  try {
    const assetType = await db.assetType.findByPk(req.params.assetTypeId);
    if (!assetType) {
      return res.status(404).json({ error: "Asset type not found" });
    }

    if (Object.keys(req.body).length === 0) {
      return res.status(400).json({ error: "No data to update" });
    }

    await assetType.update(req.body);
    res.json(assetType);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.deleteAssetType = async (req, res) => {
  try {
    const assetType = await db.assetType.findByPk(req.params.assetTypeId);
    if (!assetType) {
      return res.status(404).json({ error: "Asset type not found" });
    }

    await assetType.destroy();
    res.json({ message: "Asset type deleted" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
