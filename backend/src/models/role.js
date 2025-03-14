'use strict';
const { Model, DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  class Role extends Model {}

  Role.init({
    Role_ID: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    Role_Name: {
      type: DataTypes.ENUM('Admin', 'IT Staff', 'Finance', 'HR', 'Sales'),
      allowNull: false,
    },
    Description: {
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
    modelName: 'Role',
    tableName: 'Role',
    timestamps: false,
    charset: 'utf8mb4',
    collate: 'utf8mb4_bin',
  });

  return Role;
};
