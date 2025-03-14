'use strict';
const { Model, DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  class LogInformation extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      this.belongsTo(models.User, {
        foreignKey: 'User_ID',
        onDelete: 'SET NULL',
        onUpdate: 'CASCADE',
      });
      this.belongsTo(models.Asset, {
        foreignKey: 'Asset_ID',
        onDelete: 'SET NULL',
        onUpdate: 'CASCADE',
      });
    }
  }

  LogInformation.init(
    {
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
        defaultValue: new Date().toLocaleString('en-GB', {
          weekday: 'long',
          day: '2-digit',
          month: '2-digit',
          year: 'numeric',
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
    },
    {
      sequelize,
      modelName: 'LogInformation',
      tableName: 'LogInformations',
      timestamps: false,
      charset: 'utf8mb4',
      collate: 'utf8mb4_bin',
    }
  );

  return LogInformation;
};
