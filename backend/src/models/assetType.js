'use strict';
const { Model, DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  class AssetType extends Model {
    static associate(models) {
      // Define one-to-many relationship with Asset
    }
  }

  AssetType.init({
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
    sequelize,
    modelName: 'AssetType',
    tableName: 'AssetTypes',
    timestamps: false,
    charset: 'utf8mb4',
    collate: 'utf8mb4_bin',
  });

  return AssetType;
};
