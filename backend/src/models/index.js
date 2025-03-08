import sequelize from "../config/db";
import AssetType from "./assetType";
import Vendor from "./vendor";
import Location from "./location";
import LogInformation from "./logInformation";
import Department from "./department";
import Maintenance from "./maintenance";
import Role from "./role";
import Software from "./software";
import SoftwareStatusOnDevice from "./softwareStatusOnDevice";
import Asset from "./asset";
import User from "./user";

User.belongsTo(Role, { foreignKey: "Role_ID" });
Role.hasMany(User, { foreignKey: "Role_ID" });

Software.belongsTo(Asset, { foreignKey: "Asset_ID" });
Asset.hasMany(Software, { foreignKey: "Asset_ID" });

SoftwareStatusOnDevice.belongsTo(Asset, { foreignKey: "Asset_ID" });
Asset.hasMany(SoftwareStatusOnDevice, { foreignKey: "Asset_ID" });

SoftwareStatusOnDevice.belongsTo(Software, { foreignKey: "Software_ID" });
Software.hasMany(SoftwareStatusOnDevice, { foreignKey: "Software_ID" });

Asset.belongsTo(Vendor, { foreignKey: "Vendor_ID" });
Vendor.hasMany(Asset, { foreignKey: "Vendor_ID" });

const syncDatabase = async () => {
  try {
    await sequelize.sync({ alter: true });
    console.log("Database synced successfully.");
  } catch (error) {
    console.error("Error syncing database:", error);
  }
};

module.exports = {
  Role,
  Software,
  SoftwareStatusOnDevice,
  Asset,
  AssetType,
  Location,
  Vendor,
  LogInformation,
  Department,
  Maintenance,
  User,
  syncDatabase,
};
