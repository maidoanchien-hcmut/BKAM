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
      type: DataTypes.STRING(255),
      allowNull: false,
      defaultValue: new Date().toLocaleString("en-EN", {
        weekday: "long",
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
      }),
    },
    Updated_At: {
      type: DataTypes.STRING(255),
      allowNull: false,
      defaultValue: new Date().toLocaleString("en-EN", {
        weekday: "long",
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
      }),
    },
  }, {
    timestamps: false,
    tableName: 'Roles',
    charset: 'utf8mb4',
    collate: 'utf8mb4_bin',
  });

  return Roles;
};
