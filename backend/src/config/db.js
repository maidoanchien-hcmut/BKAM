const { Sequelize } = require("sequelize");
require("dotenv").config();
const db = require("../models/index");

const requiredEnv = ["DB_HOST", "DB_USER", "DB_PASSWORD", "DB_NAME", "DB_PORT"];
requiredEnv.forEach((key) => {
  if (!process.env[key]) {
    throw new Error(`❌ Missing required environment variable: ${key}`);
  }
});

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    dialect: "mysql",
    dialectOptions: {
      ssl: { rejectUnauthorized: true },
    },
    logging: false,
  }
);

let connectDatabase = async () => {
  try {
    await sequelize.authenticate();
    console.log("Connected to database.");
    await db.sequelize
      .sync({
        // alter: true, // Alter the tables by adding new columns
        // force: true, // Drop all tables and create new ones
        logging: false, // Disable logging
      })
      .then(() => {
        console.log("Database synchronized.");
      })
      .catch((err) => console.error("Error:", err));
  } catch (error) {
    console.error("Unable to connect to the database:", error);
  }
};
module.exports = connectDatabase;
