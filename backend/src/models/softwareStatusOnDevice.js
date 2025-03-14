'use strict';
const { Model, DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  class SoftwareStatusOnDevice extends Model {
    static associate(models) {
      this.belongsTo(models.Asset, {
        foreignKey: 'Asset_ID',
        onDelete: 'SET NULL',
        onUpdate: 'CASCADE',
      });
      this.belongsTo(models.Software, {
        foreignKey: 'Software_ID',
        onDelete: 'SET NULL',
        onUpdate: 'CASCADE',
      });
    }
  }

  SoftwareStatusOnDevice.init(
    {
      Status_ID: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      Asset_ID: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      Software_ID: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      Installation_Status: {
        type: DataTypes.ENUM('Installed', 'Not Installed', 'Corrupted'),
        allowNull: false,
      },
      Last_Checked: {
        type: DataTypes.DATE,
        allowNull: false,
      },
      Health_Status: {
        type: DataTypes.ENUM('Up-to-date', 'Outdated', 'Not Installed', 'Corrupted'),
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
    },
    {
      sequelize,
      modelName: 'SoftwareStatusOnDevice',
      tableName: 'SoftwareStatusOnDevice',
      timestamps: false,
      charset: 'utf8mb4',
      collate: 'utf8mb4_bin',
    }
  );

  return SoftwareStatusOnDevice;
};
