const sequelize = require("../config/db");
const { Sequelize } = require("sequelize");

const Asset = require("../models/asset")(sequelize, Sequelize);

// exports.getAssets = async (req, res) => {
//     try {
//         const assets = await Asset.findAll();
//         res.json(assets);
//     } catch (error) {
//         res.status(500).json({ error: error.message });
//     }
// }

exports.getAssets = async (req, res) => {
  try {
    let { page, limit } = req.query;
    page = parseInt(page) || 1;
    limit = parseInt(limit) || 10;
    const offset = (page - 1) * limit;

    const { count, rows: assets } = await Asset.findAndCountAll({
      where: { isActive: true }, // Filter active assets
      limit,
      offset,
    });

    res.json({
      totalItems: count,
      totalPages: Math.ceil(count / limit),
      currentPage: page,
      assets,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.createAsset = async (req, res) => {
  try {
    const asset = await Asset.create(req.body);
    res.status(201).json(asset);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.createManyAssets = async (req, res) => {
  try {
    const assets = await Asset.bulkCreate(req.body);
    res.status(201).json(assets);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.getAssetInfo = async (req, res) => {
  try {
    const assetInfo = await Asset.findByPk(req.params.id);
    if (assetInfo) {
      res.json(assetInfo);
    } else {
      res.status(404).json({ error: "Asset not found" });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.updateAssetInfo = async (req, res) => {
  try {
    const asset = await Asset.findByPk(req.params.id);
    if (!asset) {
      return res.status(404).json({ error: "Asset not found" });
    }

    if (Object.keys(req.body).length === 0) {
      return res.status(400).json({ error: "No data to update" });
    }

    await asset.update(req.body);
    res.json(asset);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.changeAssetStatus = async (req, res) => {
  try {
    const asset = await Asset.findByPk(req.params.id);
    if (asset) {
      await asset.update({ Status: req.body.status });
      res.json(asset);
    } else {
      res.status(404).json({ error: "Asset not found" });
    }
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};
