"use strict";
const { Model, DataTypes } = require("sequelize");

module.exports = (sequelize) => {
  class Incident extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      this.belongsTo(models.User, {
        foreignKey: "User_ID",
        onDelete: "SET NULL",
        onUpdate: "CASCADE",
      }),
      this.belongsTo(models.Asset, {
        foreignKey: "Asset_ID",
        onDelete: "SET NULL",
        onUpdate: "CASCADE",
      })
    }
  }

  Incident.init(
    {
      Incident_ID: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      Description: {
        type: DataTypes.STRING(500),
        allowNull: false,
      },
      Status: {
        type: DataTypes.ENUM("Approved", "In Progress", "Completed"),
        allowNull: false,
        defaultValue: "Approved",
      },
      Note: {
        type: DataTypes.STRING(500),
        allowNull: true,
      },

    },
    {
      sequelize,
      modelName: "Incident",
      tableName: "Incident",
      timestamps: true,
      charset: "utf8mb4",
      collate: "utf8mb4_bin",
    }
  );

  return Incident;
};
