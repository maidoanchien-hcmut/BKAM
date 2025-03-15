"use strict";
const { Model, DataTypes } = require("sequelize");

module.exports = (sequelize) => {
  class User extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      this.belongsTo(models.Role, {
        foreignKey: "Role_ID",
        onDelete: "SET NULL",
        onUpdate: "CASCADE",
      });
      this.belongsTo(models.Department, {
        foreignKey: "Department_ID",
        onDelete: "SET NULL",
        onUpdate: "CASCADE",
      });
    }
  }

  User.init(
    {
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
      Password: {
        type: DataTypes.STRING(255),
        allowNull: false,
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
      modelName: "User",
      tableName: "User",
      timestamps: false,
      charset: "utf8mb4",
      collate: "utf8mb4_bin",
    }
  );

  return User;
};
