const { DataTypes } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  const Asset = sequelize.define('Asset', {
    Asset_ID: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    Asset_Name: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    Asset_Type_ID: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    Vendor_ID: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    Location_ID: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    Purchase_Date: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    Warranty_Expiration: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    Status: {
      type: DataTypes.ENUM('In Use', 'In Repair', 'Decommissioned', 'In Storage', 'Expired'),
      allowNull: false,
    },
    Created_At: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    Created_By: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    Last_Modified: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    Last_Modified_By: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true,
    },
  }, {
    timestamps: false, // Tắt tự động tạo createdAt/updatedAt kiểu DATE
    tableName: 'Assets', // Chỉ định rõ tên bảng
    charset: 'utf8mb4', // Mã hóa giống SQL
    collate: 'utf8mb4_bin', // Collation giống SQL
  });

  return Asset;
};
