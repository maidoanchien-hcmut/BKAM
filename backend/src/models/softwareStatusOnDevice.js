const { DataTypes } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  const SoftwareStatusOnDevices = sequelize.define('SoftwareStatusOnDevices', {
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
      type: DataTypes.STRING(255),
      allowNull: false,
      defaultValue: new Date().toLocaleString("en-GB", {
        weekday: "long",
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
      }),
    },
    Health_Status: {
      type: DataTypes.ENUM('Up-to-date', 'Outdated', 'Not Installed', 'Corrupted'),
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
    timestamps: false, // Disable automatic timestamps since we manage Created_At and Updated_At manually
    tableName: 'SoftwareStatusOnDevices', // Explicitly set the table name
    charset: 'utf8mb4', // Match the SQL table's charset
    collate: 'utf8mb4_bin', // Match the SQL table's collation
  });

  return SoftwareStatusOnDevices;
};
