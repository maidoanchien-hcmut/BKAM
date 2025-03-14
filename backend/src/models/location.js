'use strict';
const { Model, DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  class Location extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }

  Location.init({
    Location_ID: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    Location_Name: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    Address: {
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
    sequelize,
    modelName: 'Location',
    tableName: 'Locations',
    timestamps: false, // Tắt tự động tạo createdAt/updatedAt kiểu DATE
    charset: 'utf8mb4', // Mã hóa giống SQL
    collate: 'utf8mb4_bin', // Collation giống SQL
  });

  return Location;
};
