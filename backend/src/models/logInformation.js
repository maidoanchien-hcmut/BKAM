const { DataTypes } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  const LogInformations = sequelize.define('LogInformations', {
    Log_ID: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    User_ID: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    Action: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    Asset_ID: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    Timestamp: {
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
      type: DataTypes.ENUM('Success', 'Failed'),
      allowNull: false,
    },
    IP_Address: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
  }, {
    timestamps: false, // Disable automatic timestamps (createdAt, updatedAt)
    tableName: 'LogInformations', // Explicitly set table name
    charset: 'utf8mb4', // Match SQL charset
    collate: 'utf8mb4_bin', // Match SQL collation
  });

  return LogInformations;
};
