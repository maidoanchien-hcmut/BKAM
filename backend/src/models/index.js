import sequelize from "../config/db";
const User = require("./user");

const syncDatabase = async () => {
  try {
    await sequelize.sync({ alter: true }); // Syncs models with DB (use `{ force: true }` to drop tables)
    console.log("Database synced successfully.");
  } catch (error) {
    console.error("Error syncing database:", error);
  }
};

module.exports = { sequelize, User, syncDatabase };
