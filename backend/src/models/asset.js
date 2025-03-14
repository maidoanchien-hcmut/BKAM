'use strict';
const { Model, DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  class Asset extends Model {
    static associate(models) {
      
      this.belongsTo(models.Location, {
        foreignKey: "Location_ID",
        onDelete: "SET NULL",
        onUpdate: "CASCADE",
      });
      
      this.belongsTo(models.AssetType, {
        foreignKey: "Asset_Type_ID",
        onDelete: "SET NULL",
        onUpdate: "CASCADE",
      });
    
      this.belongsTo(models.Vendor, {
        foreignKey: "Vendor_ID",
        onDelete: "SET NULL",
        onUpdate: "CASCADE",
      });

    }
  }

  Asset.init({
    Asset_ID: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    Asset_Name: {
      type: DataTypes.STRING(255),
      allowNull: false,
      unique: true,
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
      type: DataTypes.STRING(255),
      allowNull: false,
      defaultValue: new Date().toLocaleString("en-GB", {
        weekday: "long",
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
      }),
    },
    Warranty_Expiration: {
      type: DataTypes.STRING(255),
      allowNull: false,
      defaultValue: new Date().toLocaleString("en-GB", {
        weekday: "long",
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
      }),
    },
    Status: {
      type: DataTypes.ENUM('In Use', 'In Repair', 'Decommissioned', 'In Storage', 'Expired'),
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
    isActive: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true,
    },
  }, {
    sequelize,
    modelName: 'Asset',
    tableName: 'Assets',
    timestamps: false, // Tắt tự động tạo createdAt/updatedAt kiểu DATE
    charset: 'utf8mb4', // Mã hóa giống SQL
    collate: 'utf8mb4_bin', // Collation giống SQL
  });

  return Asset;
};
