const { DataTypes } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  const Maintenances = sequelize.define('Maintenances', {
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
      type: DataTypes.STRING(255),
      allowNull: false,
      defaultValue: new Date().toLocaleString("en-GB", {
        weekday: "long",
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
      }),
    },
    Next_Scheduled_Date: {
      type: DataTypes.STRING(255),
      allowNull: false,
      defaultValue: new Date().toLocaleString("en-GB", {
        weekday: "long",
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
      }),
    },
    Status: {
      type: DataTypes.ENUM('Completed', 'Pending', 'In Progress'),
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
    tableName: 'Maintenances', // Explicitly set the table name
    charset: 'utf8mb4', // Match the SQL table's charset
    collate: 'utf8mb4_bin', // Match the SQL table's collation
  });

  return Maintenances;
};
