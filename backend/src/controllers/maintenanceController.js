const { Sequelize, Op } = require("sequelize");
const db = require("../models");
const Maintenance = db.Maintenance;

// Create a new maintenance
exports.createMaintenance = async (req, res) => {
  try {
    const {
      Asset_ID,
      Maintenance_Type,
      Performed_By,
      Vendor_ID,
      Maintenance_Date,
      Next_Scheduled_Date,
      Status,
      Created_By,
    } = req.body;
    const maintenance = await Maintenance.create({
      Asset_ID,
      Maintenance_Type,
      Performed_By,
      Vendor_ID,
      Maintenance_Date,
      Next_Scheduled_Date,
      Status,
      Created_At: new Date(),
      Created_By,
      Last_Modified: new Date(),
      Last_Modified_By: Created_By,
    });
    res.status(201).json(maintenance);
  } catch (error) {
    console.log(db);
    res.status(500).json({ error: error.message });
  }
};

// Create multiple maintenances
exports.createMaintenances = async (req, res) => {
  try {
    const maintenances = await Maintenance.bulkCreate(req.body);
    res.status(201).json(maintenances);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get all maintenances
exports.getAllMaintenances = async (req, res) => {
  try {
    const maintenances = await Maintenance.findAll();
    res.status(200).json(maintenances);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get all maintenances with pagination, sorting, and search
exports.getMaintenances = async (req, res) => {
  try {
    let {
      search = "",
      sortBy = "Maintenance_ID",
      order = "ASC",
      page = 1,
      limit = 10,
    } = req.query;

    // Ensure sorting field is valid
    const validSortFields = [
      "Maintenance_ID",
      "Asset_ID",
      "Maintenance_Type",
      "Performed_By",
      "Vendor_ID",
      "Maintenance_Date",
      "Next_Scheduled_Date",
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
              Sequelize.fn("LOWER", Sequelize.col("Maintenance_Type")),
              "LIKE",
              `%${search.toLowerCase()}%`
            ),
          ],
        }
      : {};

    // Fetch maintenances with pagination, sorting, and search
    const { count, rows } = await Maintenance.findAndCountAll({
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
      maintenances: rows,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get a single maintenance by ID
exports.getMaintenanceById = async (req, res) => {
  try {
    const { id } = req.params;
    const maintenance = await Maintenance.findByPk(id);
    if (!maintenance)
      return res.status(404).json({ message: "Maintenance not found" });
    res.status(200).json(maintenance);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Update a maintenance
exports.updateMaintenance = async (req, res) => {
  try {
    const { id } = req.params;
    const {
      Asset_ID,
      Maintenance_Type,
      Performed_By,
      Vendor_ID,
      Maintenance_Date,
      Next_Scheduled_Date,
      Status,
      Last_Modified_By,
    } = req.body;
    const maintenance = await Maintenance.findByPk(id);
    if (!maintenance)
      return res.status(404).json({ message: "Maintenance not found" });

    await maintenance.update({
      Asset_ID,
      Maintenance_Type,
      Performed_By,
      Vendor_ID,
      Maintenance_Date,
      Next_Scheduled_Date,
      Status,
      Last_Modified: new Date(),
      Last_Modified_By,
    });
    res.status(200).json(maintenance);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Delete a maintenance
exports.deleteMaintenance = async (req, res) => {
  try {
    const { id } = req.params;
    const maintenance = await Maintenance.findByPk(id);
    if (!maintenance)
      return res.status(404).json({ message: "Maintenance not found" });

    await maintenance.destroy();
    res.status(200).json({ message: "Maintenance deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
