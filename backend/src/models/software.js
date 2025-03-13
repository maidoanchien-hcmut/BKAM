const { DataTypes } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  const Software = sequelize.define('Software', {
    Software_ID: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    Asset_ID: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    Software_Name: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    Version: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    License_Type: {
      type: DataTypes.ENUM('Subscription', 'Perpetual', 'Free', 'Enterprise', 'Community', 'Pre-installed'),
      allowNull: false,
    },
    Installation_Date: {
      type: DataTypes.STRING(255),
      allowNull: false,
      defaultValue: new Date().toLocaleString("en-GB", {
        weekday: "long",
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
      }),
    },
    Expiration_Date: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    Status: {
      type: DataTypes.ENUM('Active', 'Expired'),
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
    timestamps: false, // Disable automatic timestamp fields
    tableName: 'Software', // Specify the exact table name
    charset: 'utf8mb4', // Match SQL charset
    collate: 'utf8mb4_bin', // Match SQL collation
  });

  return Software;
};
