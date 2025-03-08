const { DataTypes } = require("sequelize");
import sequelize from "../config/db";
const Asset = require("./asset");
const Vendor = require("./vendor");

const Maintenance = sequelize.define(
  "Maintenance",
  {
    Maintenance_ID: {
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
    Maintenance_Type: {
      type: DataTypes.ENUM(
        "Scheduled",
        "Emergency",
        "Repair",
        "Upgrade",
        "Inspection"
      ),
      allowNull: false,
    },
    Performed_By: {
      type: DataTypes.ENUM("Internal IT", "Vendor"),
      allowNull: false,
    },
    Vendor_ID: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: Vendor,
        key: "Vendor_ID",
      },
    },
    Maintenance_Date: {
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: new Date().toLocaleString("vi-VN", {
        weekday: "long",
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
      }),
    },
    Next_Scheduled_Date: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    Status: {
      type: DataTypes.ENUM("Completed", "Pending", "In Progress"),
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

export default Maintenance;
