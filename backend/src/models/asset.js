const { DataTypes } = require("sequelize");
import sequelize from "../config/db";
const AssetType = require("./assetType");
const Vendor = require("./vendor");
const Location = require("./location");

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
    },
    Asset_Type_ID: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: AssetType,
        key: "Asset_Type_ID",
      },
    },
    Vendor_ID: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: Vendor,
        key: "Vendor_ID",
      },
    },
    Location_ID: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: Location,
        key: "Location_ID",
      },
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
      defaultValue: "In Use",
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
