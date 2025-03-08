const { DataTypes } = require("sequelize");
import sequelize from "../config/db";
const User = require("./user");
const Asset = require("./asset");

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
      references: {
        model: User,
        key: "User_ID",
      },
    },
    Action: {
      type: DataTypes.STRING, // Hoặc ENUM nếu có danh sách hành động cố định
      allowNull: false,
    },
    Asset_ID: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: Asset,
        key: "Asset_ID",
      },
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
      allowNull: true, // Nếu bạn muốn lưu IP, có thể sử dụng middleware trong Express để lấy IP
    },
  },
  {
    timestamps: false,
  }
);

export default LogInformation;
