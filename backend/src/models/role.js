const { DataTypes } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  const Roles = sequelize.define('Roles', {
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
  }, {
    timestamps: false,
    tableName: 'Roles',
    charset: 'utf8mb4',
    collate: 'utf8mb4_bin',
  });

  return Roles;
};
