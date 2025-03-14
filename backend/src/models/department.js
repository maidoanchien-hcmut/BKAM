'use strict';
const { Model, DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  class Department extends Model {}

  Department.init({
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
    modelName: 'Department',
    tableName: 'Department',
    timestamps: false,
    charset: 'utf8mb4',
    collate: 'utf8mb4_bin',
  });

  return Department;
};
