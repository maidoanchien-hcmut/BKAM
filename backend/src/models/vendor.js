'use strict';
const { Model, DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  class Vendor extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }

  Vendor.init(
    {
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
        defaultValue: new Date().toLocaleString('en-GB', {
          weekday: 'long',
          day: '2-digit',
          month: '2-digit',
          year: 'numeric',
        }),
      },
      Updated_At: {
        type: DataTypes.STRING(255),
        allowNull: false,
        defaultValue: new Date().toLocaleString('en-GB', {
          weekday: 'long',
          day: '2-digit',
          month: '2-digit',
          year: 'numeric',
        }),
      },
    },
    {
      sequelize,
      modelName: 'Vendor',
      tableName: 'Vendors',
      timestamps: false,
      charset: 'utf8mb4',
      collate: 'utf8mb4_bin',
    }
  );

  return Vendor;
};
