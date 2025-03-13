const { DataTypes } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  const Departments = sequelize.define('Departments', {
    Department_ID: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    Department_Name: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    Manager: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    Location: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    Created_At: {
      type: DataTypes.STRING(255),
      allowNull: false,
      defaultValue: new Date().toLocaleString("en-GB", {
        weekday: "long",
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
      }),
    },
    Updated_At: {
      type: DataTypes.STRING(255),
      allowNull: false,
      defaultValue: new Date().toLocaleString("en-GB", {
        weekday: "long",
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
      }),
    },
  }, {
    timestamps: false, // Tắt tự động tạo createdAt/updatedAt kiểu DATE
    tableName: 'Departments', // Chỉ định tên bảng
    charset: 'utf8mb4', // Mã hóa giống SQL
    collate: 'utf8mb4_bin', // Collation giống SQL
  });

  return Departments;
};
