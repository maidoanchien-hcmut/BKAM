const { Sequelize, Op } = require("sequelize");
const db = require("../models");
const SoftwareStatusOnDevice = db.SoftwareStatusOnDevice;

// Create a new softwareStatusOnDevice
exports.createSoftwareStatus = async (req, res) => {
  try {
    const {
      Asset_ID,
      Software_ID,
      Installation_Status,
      Last_Checked,
      Health_Status,
      Created_By,
    } = req.body;
    const softwareStatusOnDevice = await SoftwareStatusOnDevice.create({
      Asset_ID,
      Software_ID,
      Installation_Status,
      Last_Checked,
      Health_Status,
      Created_At: new Date(),
      Created_By,
      Last_Modified: new Date(),
      Last_Modified_By: Created_By,
    });
    res.status(201).json(softwareStatusOnDevice);
  } catch (error) {
    console.log(db);
    res.status(500).json({ error: error.message });
  }
};

// Create multiple softwareStatusOnDevices
exports.createSoftwareStatuses = async (req, res) => {
  try {
    const softwareStatusOnDevices = await SoftwareStatusOnDevice.bulkCreate(
      req.body
    );
    res.status(201).json(softwareStatusOnDevices);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get all softwareStatusOnDevices
exports.getAllSoftwareStatus = async (req, res) => {
  try {
    const softwareStatusOnDevices = await SoftwareStatusOnDevice.findAll();
    res.status(200).json(softwareStatusOnDevices);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get all softwareStatusOnDevices with pagination, sorting, and search
exports.getSoftwareStatus = async (req, res) => {
  try {
    let {
      search = "",
      sortBy = "Status_ID",
      order = "ASC",
      page = 1,
      limit = 10,
    } = req.query;

    // Ensure sorting field is valid
    const validSortFields = [
      "Status_ID",
      "Asset_ID",
      "Software_ID",
      "Installation_Status",
      "Last_Checked",
      "Health_Status",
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
              Sequelize.fn("LOWER", Sequelize.col("Installation_Status")),
              "LIKE",
              `%${search.toLowerCase()}%`
            ),
            Sequelize.where(
              Sequelize.fn("LOWER", Sequelize.col("Health_Status")),
              "LIKE",
              `%${search.toLowerCase()}%`
            ),
          ],
        }
      : {};

    // Fetch softwareStatusOnDevices with pagination, sorting, and search
    const { count, rows } = await SoftwareStatusOnDevice.findAndCountAll({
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
      softwareStatusOnDevices: rows,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get a single softwareStatusOnDevice by ID
exports.getSoftwareStatusById = async (req, res) => {
  try {
    const { id } = req.params;
    const softwareStatusOnDevice = await SoftwareStatusOnDevice.findByPk(id);
    if (!softwareStatusOnDevice)
      return res
        .status(404)
        .json({ message: "SoftwareStatusOnDevice not found" });
    res.status(200).json(softwareStatusOnDevice);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Update a softwareStatusOnDevice
exports.updateSoftwareStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const {
      Asset_ID,
      Software_ID,
      Installation_Status,
      Last_Checked,
      Health_Status,
      Last_Modified_By,
    } = req.body;
    const softwareStatusOnDevice = await SoftwareStatusOnDevice.findByPk(id);
    if (!softwareStatusOnDevice)
      return res
        .status(404)
        .json({ message: "SoftwareStatusOnDevice not found" });

    await softwareStatusOnDevice.update({
      Asset_ID,
      Software_ID,
      Installation_Status,
      Last_Checked,
      Health_Status,
      Last_Modified: new Date(),
      Last_Modified_By,
    });
    res.status(200).json(softwareStatusOnDevice);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Delete a softwareStatusOnDevice
exports.deleteSoftwareStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const softwareStatusOnDevice = await SoftwareStatusOnDevice.findByPk(id);
    if (!softwareStatusOnDevice)
      return res
        .status(404)
        .json({ message: "SoftwareStatusOnDevice not found" });

    await softwareStatusOnDevice.destroy();
    res
      .status(200)
      .json({ message: "SoftwareStatusOnDevice deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
