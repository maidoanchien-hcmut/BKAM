const { Sequelize, Op } = require("sequelize");
const db = require("../models");
const AssetType = db.AssetType;

// Create a new assetType
exports.createAssetType = async (req, res) => {
  try {
    const { Asset_Type_Name, Description, Created_By } = req.body;
    const assetType = await AssetType.create({
      Asset_Type_Name,
      Description,
      Created_At: new Date(),
      Created_By,
      Last_Modified: new Date(),
      Last_Modified_By: Created_By,
    });
    res.status(201).json(assetType);
  } catch (error) {
    console.log(db);
    res.status(500).json({ error: error.message });
  }
};

// Create multiple assetTypes
exports.createAssetTypes = async (req, res) => {
  try {
    const assetTypes = await AssetType.bulkCreate(req.body);
    res.status(201).json(assetTypes);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get all assetTypes
exports.getAllAssetTypes = async (req, res) => {
  try {
    const assetTypes = await AssetType.findAll();
    res.status(200).json(assetTypes);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get all assetTypes with pagination, sorting, and search
exports.getAssetTypes = async (req, res) => {
  try {
    let {
      search = "",
      sortBy = "Asset_Type_ID",
      order = "ASC",
      page = 1,
      limit = 10,
    } = req.query;

    // Ensure sorting field is valid
    const validSortFields = ["Asset_Type_ID", "Asset_Type_Name", "Description"];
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
              Sequelize.fn("LOWER", Sequelize.col("Asset_Type_Name")),
              "LIKE",
              `%${search.toLowerCase()}%`
            ),
            Sequelize.where(
              Sequelize.fn("LOWER", Sequelize.col("Description")),
              "LIKE",
              `%${search.toLowerCase()}%`
            ),
          ],
        }
      : {};

    // Fetch assetTypes with pagination, sorting, and search
    const { count, rows } = await AssetType.findAndCountAll({
      where: searchCondition,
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
      assetTypes: rows,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get a single assetType by ID
exports.getAssetTypeById = async (req, res) => {
  try {
    const { id } = req.params;
    const assetType = await AssetType.findByPk(id);
    if (!assetType)
      return res.status(404).json({ message: "Asset_Type not found" });
    res.status(200).json(assetType);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Update a assetType
exports.updateAssetType = async (req, res) => {
  try {
    const { id } = req.params;
    const { Asset_Type_Name, Description, Last_Modified_By } = req.body;
    const assetType = await AssetType.findByPk(id);
    if (!assetType)
      return res.status(404).json({ message: "Asset_Type not found" });

    await assetType.update({
      Asset_Type_Name,
      Description,
      Last_Modified: new Date(),
      Last_Modified_By,
    });
    res.status(200).json(assetType);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Delete a assetType
exports.deleteAssetType = async (req, res) => {
  try {
    const { id } = req.params;
    const assetType = await AssetType.findByPk(id);
    if (!assetType)
      return res.status(404).json({ message: "Asset_Type not found" });

    await assetType.destroy();
    res.status(200).json({ message: "Asset_Type deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
