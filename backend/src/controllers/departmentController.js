const { Sequelize, Op } = require("sequelize");
const db = require("../models");
const Department = db.Department;

// Create a new department
exports.createDepartment = async (req, res) => {
  try {
    const { Department_Name, Manager, Location, Created_By } = req.body;
    const department = await Department.create({
      Department_Name,
      Manager,
      Location,
      Created_At: new Date(),
      Created_By,
      Last_Modified: new Date(),
      Last_Modified_By: Created_By,
    });
    res.status(201).json(department);
  } catch (error) {
    console.log(db);
    res.status(500).json({ error: error.message });
  }
};

// Create multiple departments
exports.createDepartments = async (req, res) => {
  try {
    const departments = await Department.bulkCreate(req.body);
    res.status(201).json(departments);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get all departments
exports.getAllDepartments = async (req, res) => {
  try {
    const departments = await Department.findAll();
    res.status(200).json(departments);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get all departments with pagination, sorting, and search
exports.getDepartments = async (req, res) => {
  try {
    let {
      search = "",
      sortBy = "Department_ID",
      order = "ASC",
      page = 1,
      limit = 10,
    } = req.query;

    // Ensure sorting field is valid
    const validSortFields = [
      "Department_ID",
      "Department_Name",
      "Manager",
      "Location",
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
              Sequelize.fn("LOWER", Sequelize.col("Department_Name")),
              "LIKE",
              `%${search.toLowerCase()}%`
            ),
            Sequelize.where(
              Sequelize.fn("LOWER", Sequelize.col("Manager")),
              "LIKE",
              `%${search.toLowerCase()}%`
            ),
            Sequelize.where(
              Sequelize.fn("LOWER", Sequelize.col("Location")),
              "LIKE",
              `%${search.toLowerCase()}%`
            ),
          ],
        }
      : {};

    // Fetch departments with pagination, sorting, and search
    const { count, rows } = await Department.findAndCountAll({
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
      departments: rows,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get a single department by ID
exports.getDepartmentById = async (req, res) => {
  try {
    const { id } = req.params;
    const department = await Department.findByPk(id);
    if (!department)
      return res.status(404).json({ message: "Department not found" });
    res.status(200).json(department);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Update a department
exports.updateDepartment = async (req, res) => {
  try {
    const { id } = req.params;
    const { Department_Name, Manager, Location, Last_Modified_By } = req.body;
    const department = await Department.findByPk(id);
    if (!department)
      return res.status(404).json({ message: "Department not found" });

    await department.update({
      Department_Name,
      Manager,
      Location,
      Last_Modified: new Date(),
      Last_Modified_By,
    });
    res.status(200).json(department);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Delete a department
exports.deleteDepartment = async (req, res) => {
  try {
    const { id } = req.params;
    const department = await Department.findByPk(id);
    if (!department)
      return res.status(404).json({ message: "Department not found" });

    await department.destroy();
    res.status(200).json({ message: "Department deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
