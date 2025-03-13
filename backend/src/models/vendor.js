const { DataTypes } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  const Vendors = sequelize.define('Vendors', {
    Vendor_ID: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    Vendor_Name: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    Contact_Person: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    Email: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    Phone: {
      type: DataTypes.STRING(20),
      allowNull: false,
    },
    Location: {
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
    timestamps: false,
    tableName: 'Vendors',
    charset: 'utf8mb4',
    collate: 'utf8mb4_bin',
  });

  return Vendors;
};
