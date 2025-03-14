const { Sequelize, Op } = require("sequelize");
const db = require("../models");
const Role = db.Role;

// Create a new role
exports.createRole = async (req, res) => {
  try {
    const { Role_Name, Description, Created_By } = req.body;
    const role = await Role.create({
      Role_Name,
      Description,
      Created_At: new Date(),
      Created_By,
      Last_Modified: new Date(),
      Last_Modified_By: Created_By,
    });
    res.status(201).json(role);
  } catch (error) {
    console.log(db);
    res.status(500).json({ error: error.message });
  }
};

// Create multiple roles
exports.createRoles = async (req, res) => {
  try {
    const roles = await Role.bulkCreate(req.body);
    res.status(201).json(roles);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get all roles
exports.getAllRoles = async (req, res) => {
  try {
    const roles = await Role.findAll();
    res.status(200).json(roles);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get all roles with pagination, sorting, and search
exports.getRoles = async (req, res) => {
  try {
    let {
      search = "",
      sortBy = "Role_ID",
      order = "ASC",
      page = 1,
      limit = 10,
    } = req.query;

    // Ensure sorting field is valid
    const validSortFields = ["Role_ID", "Role_Name", "Description"];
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
              Sequelize.fn("LOWER", Sequelize.col("Role_Name")),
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

    // Fetch roles with pagination, sorting, and search
    const { count, rows } = await Role.findAndCountAll({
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
      roles: rows,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get a single role by ID
exports.getRoleById = async (req, res) => {
  try {
    const { id } = req.params;
    const role = await Role.findByPk(id);
    if (!role) return res.status(404).json({ message: "Role not found" });
    res.status(200).json(role);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Update a role
exports.updateRole = async (req, res) => {
  try {
    const { id } = req.params;
    const { Role_Name, Description, Last_Modified_By } = req.body;
    const role = await Role.findByPk(id);
    if (!role) return res.status(404).json({ message: "Role not found" });

    await role.update({
      Role_Name,
      Description,
      Last_Modified: new Date(),
      Last_Modified_By,
    });
    res.status(200).json(role);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Delete a role
exports.deleteRole = async (req, res) => {
  try {
    const { id } = req.params;
    const role = await Role.findByPk(id);
    if (!role) return res.status(404).json({ message: "Role not found" });

    await role.destroy();
    res.status(200).json({ message: "Role deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
