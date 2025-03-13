const { DataTypes } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  const AssetTypes = sequelize.define('AssetTypes', {
    Asset_Type_ID: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    Asset_Type_Name: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    Description: {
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
    tableName: 'AssetTypes', // Chỉ định tên bảng
    charset: 'utf8mb4', // Mã hóa giống SQL
    collate: 'utf8mb4_bin', // Collation giống SQL
  });

  return AssetTypes;
};
