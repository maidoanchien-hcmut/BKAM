"use strict";
const { Model, DataTypes } = require("sequelize");

module.exports = (sequelize) => {
  class StatusHistory extends Model {
    static associate(models) {
      this.belongsTo(models.Incident,{
        foreignKey: "Incident_ID",
        onDelete: "CASCADE",
        onUpdate: "CASCADE",
      })
    }
  }

  StatusHistory.init(
    {
      Incident_ID: {
        type: DataTypes.INTEGER,
      },
      Status: {
        type: DataTypes.ENUM("Approved", "In Progress", "Completed"),
        allowNull: false,
        defaultValue: "Approved",
      },
      TimeStamps: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW,
      },
    },
    {
      sequelize,
      modelName: "StatusHistory",
      tableName: "StatusHistory",
      timestamps: false,
      charset: "utf8mb4",
      collate: "utf8mb4_bin",
    }
  );

  return StatusHistory;
};
