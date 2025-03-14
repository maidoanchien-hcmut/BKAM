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
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    Last_Modified: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    Last_Modified_By: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true,
    },
  }, {
    sequelize,
    modelName: 'Asset',
    tableName: 'Asset',
    timestamps: false, // Tắt tự động tạo createdAt/updatedAt kiểu DATE
    charset: 'utf8mb4', // Mã hóa giống SQL
    collate: 'utf8mb4_bin', // Collation giống SQL
  });

  return Asset;
};
