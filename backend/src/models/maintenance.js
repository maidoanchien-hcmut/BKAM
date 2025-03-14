'use strict';
const { Model, DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  class Maintenance extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The models/index file will call this method automatically.
     */
    static associate(models) {
      // define association here
      this.belongsTo(models.Asset, {
        foreignKey: 'Asset_ID',
        onDelete: 'SET NULL',
        onUpdate: 'CASCADE',
      });
      this.belongsTo(models.Vendor, {
        foreignKey: 'Vendor_ID',
        onDelete: 'SET NULL',
        onUpdate: 'CASCADE',
      });
    }
  }

  Maintenance.init({
    Maintenance_ID: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    Asset_ID: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    Maintenance_Type: {
      type: DataTypes.ENUM('Scheduled', 'Emergency', 'Repair', 'Upgrade', 'Inspection'),
      allowNull: false,
    },
    Performed_By: {
      type: DataTypes.ENUM('Internal IT', 'Vendor'),
      allowNull: false,
    },
    Vendor_ID: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    Maintenance_Date: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    Next_Scheduled_Date: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    Status: {
      type: DataTypes.ENUM('Completed', 'Pending', 'In Progress'),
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
    modelName: 'Maintenance',
    tableName: 'Maintenance',
    timestamps: false,
    charset: 'utf8mb4',
    collate: 'utf8mb4_bin',
  });

  return Maintenance;
};
