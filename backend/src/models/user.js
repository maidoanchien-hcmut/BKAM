const { DataTypes } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  const Users = sequelize.define('Users', {
    User_ID: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    Full_Name: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    Email: {
      type: DataTypes.STRING(255),
      allowNull: false,
      unique: true,
    },
    Role_ID: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    Department_ID: {
      type: DataTypes.INTEGER,
      allowNull: true,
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
    tableName: 'Users',
    charset: 'utf8mb4',
    collate: 'utf8mb4_bin',
  });

  return Users;
};
