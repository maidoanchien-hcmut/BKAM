const { DataTypes } = require("sequelize");
import sequelize from "../config/db";

const LogInformation = sequelize.define(
  "LogInformation",
  {
    Log_ID: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    User_ID: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    Action: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    Asset_ID: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    Timestamp: {
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: new Date().toLocaleString("vi-VN", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
      }),
    },
    Status: {
      type: DataTypes.ENUM("Success", "Failed"),
      allowNull: false,
    },
    IP_Address: {
      type: DataTypes.STRING,
      allowNull: false, // Nếu bạn muốn lưu IP, có thể sử dụng middleware trong Express để lấy IP
    },
  },
  {
    timestamps: false,
  }
);

export default LogInformation;
