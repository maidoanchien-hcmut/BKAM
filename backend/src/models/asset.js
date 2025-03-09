const { DataTypes } = require("sequelize");
import sequelize from "../config/db";

const Asset = sequelize.define(
  "Asset",
  {
    Asset_ID: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    Asset_Name: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    Asset_Type_ID: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    Vendor_ID: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    Location_ID: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    Purchase_Date: {
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: new Date().toLocaleString("en-EN", {
        weekday: "long",
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
      }),
    },
    Warranty_Expiration: {
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: new Date().toLocaleString("en-EN", {
        weekday: "long",
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
      }),
    },
    Status: {
      type: DataTypes.ENUM(
        "In Use",
        "In Repair",
        "Decommissioned",
        "In Storage",
        "Expired"
      ),
      allowNull: false,
    },
    Created_At: {
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: new Date().toLocaleString("en-EN", {
        weekday: "long",
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
      }),
    },
    Updated_At: {
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: new Date().toLocaleString("en-EN", {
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

export default Asset;
