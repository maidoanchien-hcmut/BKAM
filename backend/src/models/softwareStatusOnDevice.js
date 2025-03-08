const { DataTypes } = require("sequelize");
import sequelize from "../config/db";
const Asset = require("./asset");
const Software = require("./software");

const SoftwareStatusOnDevice = sequelize.define(
  "SoftwareStatusOnDevice",
  {
    Status_ID: {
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
    Software_ID: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: Software,
        key: "Software_ID",
      },
    },
    Installation_Status: {
      type: DataTypes.ENUM("Installed", "Not Installed", "Corrupted"),
      allowNull: false,
    },
    Last_Checked: {
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: new Date().toLocaleString("vi-VN", {
        weekday: "long",
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
      }),
    },
    Health_Status: {
      type: DataTypes.ENUM(
        "Up-to-date",
        "Outdated",
        "Not Installed",
        "Corrupted"
      ),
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

export default SoftwareStatusOnDevice;
