const { DataTypes } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  const Locations = sequelize.define('Locations', {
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
    timestamps: false, // Tắt tự động tạo createdAt/updatedAt kiểu DATE
    tableName: 'Locations', // Chỉ định tên bảng
    charset: 'utf8mb4', // Mã hóa giống SQL
    collate: 'utf8mb4_bin', // Collation giống SQL
  });

  return Locations;
};
