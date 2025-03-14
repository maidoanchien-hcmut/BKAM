'use strict';
const { Model, DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  class Software extends Model {
    static associate(models) {
      this.belongsTo(models.Asset, {
        foreignKey: "Asset_ID",
        onDelete: "SET NULL",
        onUpdate: "CASCADE",
      });
    }
  }

  Software.init({
    Software_ID: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    Asset_ID: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    Software_Name: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    Version: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    License_Type: {
      type: DataTypes.ENUM('Subscription', 'Perpetual', 'Free', 'Enterprise', 'Community', 'Pre-installed'),
      allowNull: false,
    },
    Installation_Date: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    Expiration_Date: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    Status: {
      type: DataTypes.ENUM('Active', 'Expired'),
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
  }, {
    sequelize,
    modelName: 'Software',
    tableName: 'Software',
    timestamps: false,
    charset: 'utf8mb4',
    collate: 'utf8mb4_bin',
  });

  return Software;
};
