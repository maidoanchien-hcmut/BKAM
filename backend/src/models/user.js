const { DataTypes } = require("sequelize");
import sequelize from "../config/db";

const User = sequelize.define(
  "User",
  {
    User_ID: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    Full_Name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    Email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
      validate: {
        isEmail: true, // Kiểm tra định dạng email
      },
    },
    Role_ID: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "Roles", // Tên bảng Role trong DB
        key: "Role_ID",
      },
    },
    Department_ID: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "Departments", // Tên bảng Department trong DB
        key: "Department_ID",
      },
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
    timestamps: false, // Vô hiệu hóa createdAt và updatedAt mặc định của Sequelize
  }
);

export default User;
