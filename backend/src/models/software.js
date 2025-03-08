const { DataTypes } = require("sequelize");
import sequelize from "../config/db";
const Asset = require("./asset");

const Software = sequelize.define(
  "Software",
  {
    Software_ID: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    Asset_ID: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: Asset,
        key: "Asset_ID",
      },
    },
    Software_Name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    Version: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    License_Type: {
      type: DataTypes.ENUM(
        "Subscription",
        "Perpetual",
        "Free",
        "Enterprise",
        "Community",
        "Pre-installed"
      ),
      allowNull: false,
    },
    Installation_Date: {
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: new Date().toLocaleString("vi-VN", {
        weekday: "long",
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
      }),
    },
    Expiration_Date: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    Status: {
      type: DataTypes.ENUM("Active", "Expired"),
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

export default Software;
