const { Sequelize, Op } = require("sequelize");
const db = require("../models");
const Software = db.Software;

// Create a new software
exports.createSoftware = async (req, res) => {
  try {
    const {
      Asset_ID,
      Software_Name,
      Version,
      License_Type,
      Installation_Date,
      Expiration_Date,
      Status,
      Created_By,
    } = req.body;
    const software = await Software.create({
      Asset_ID,
      Software_Name,
      Version,
      License_Type,
      Installation_Date,
      Expiration_Date,
      Status,
      Created_At: new Date(),
      Created_By,
      Last_Modified: new Date(),
      Last_Modified_By: Created_By,
    });
    res.status(201).json(software);
  } catch (error) {
    console.log(db);
    res.status(500).json({ error: error.message });
  }
};

// Create multiple softwares
exports.createSoftwares = async (req, res) => {
  try {
    const softwares = await Software.bulkCreate(req.body);
    res.status(201).json(softwares);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get all softwares
exports.getAllSoftwares = async (req, res) => {
  try {
    const softwares = await Software.findAll();
    res.status(200).json(softwares);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get all softwares with pagination, sorting, and search
exports.getSoftwares = async (req, res) => {
  try {
    let {
      search = "",
      sortBy = "Software_ID",
      order = "ASC",
      page = 1,
      limit = 10,
    } = req.query;

    // Ensure sorting field is valid
    const validSortFields = [
      "Software_ID",
      "Software_Name",
      "Asset_ID",
      "Version",
      "License_Type",
      "Installation_Date",
      "Expiration_Date",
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
              Sequelize.fn("LOWER", Sequelize.col("Software_Name")),
              "LIKE",
              `%${search.toLowerCase()}%`
            ),
            Sequelize.where(
              Sequelize.fn("LOWER", Sequelize.col("Version")),
              "LIKE",
              `%${search.toLowerCase()}%`
            ),
            Sequelize.where(
              Sequelize.fn("LOWER", Sequelize.col("License_Type")),
              "LIKE",
              `%${search.toLowerCase()}%`
            ),
          ],
        }
      : {};

    // Fetch softwares with pagination, sorting, and search
    const { count, rows } = await Software.findAndCountAll({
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
      softwares: rows,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get a single software by ID
exports.getSoftwareById = async (req, res) => {
  try {
    const { id } = req.params;
    const software = await Software.findByPk(id);
    if (!software)
      return res.status(404).json({ message: "Software not found" });
    res.status(200).json(software);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Update a software
exports.updateSoftware = async (req, res) => {
  try {
    const { id } = req.params;
    const {
      Asset_ID,
      Software_Name,
      Version,
      License_Type,
      Installation_Date,
      Expiration_Date,
      Status,
      Last_Modified_By,
    } = req.body;
    const software = await Software.findByPk(id);
    if (!software)
      return res.status(404).json({ message: "Software not found" });

    await software.update({
      Asset_ID,
      Software_Name,
      Version,
      License_Type,
      Installation_Date,
      Expiration_Date,
      Status,
      Last_Modified: new Date(),
      Last_Modified_By,
    });
    res.status(200).json(software);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Delete a software
exports.deleteSoftware = async (req, res) => {
  try {
    const { id } = req.params;
    const software = await Software.findByPk(id);
    if (!software)
      return res.status(404).json({ message: "Software not found" });

    await software.destroy();
    res.status(200).json({ message: "Software deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
