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
    tableName: 'Vendors',
    charset: 'utf8mb4',
    collate: 'utf8mb4_bin',
  });

  return Vendors;
};
