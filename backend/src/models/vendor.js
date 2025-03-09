const { DataTypes } = require("sequelize");
import sequelize from "../config/db";

const Vendor = sequelize.define(
  "Vendor",
  {
    Vendor_ID: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    Vendor_Name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    Contact_Person: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    Email: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        isEmail: true,
      },
    },
    Phone: {
      type: DataTypes.STRING(20),
      allowNull: false,
    },
    Location: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    Created_At: {
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: new Date().toLocaleString("vi-VN", {
        weekday: "long",
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
      }),
    },
    Updated_At: {
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: new Date().toLocaleString("vi-VN", {
        weekday: "long",
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
      }),
    },
  },
  {
    timestamps: false,
  }
);

export default Vendor;
