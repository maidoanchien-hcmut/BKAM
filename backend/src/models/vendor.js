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
        type: DataTypes.DATE,
        allowNull: false,
      },
      Created_By: {
        type: DataTypes.STRING(255),
        allowNull: false,
      },
      Last_Modified: {
        type: DataTypes.DATE,
        allowNull: false,
      },
      Last_Modified_By: {
        type: DataTypes.STRING(255),
        allowNull: false,
      },
    },
    {
      sequelize,
      modelName: 'Vendor',
      tableName: 'Vendor',
      timestamps: false,
      charset: 'utf8mb4',
      collate: 'utf8mb4_bin',
    }
  );

  return Vendor;
};
