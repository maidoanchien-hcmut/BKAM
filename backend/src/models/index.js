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

//asset.js
Asset.belongsTo(AssetType, { foreignKey: "Asset_Type_ID" });
AssetType.hasMany(Asset);

Asset.belongsTo(Vendor, { foreignKey: "Vendor_ID" });
Vendor.hasMany(Asset);

Asset.belongsTo(Location, { foreignKey: "Location_ID" });
Location.hasMany(Asset);

//logInformation.js
LogInformation.belongsTo(Asset, { foreignKey: "Asset_ID" });
Asset.hasMany(LogInformation);

LogInformation.belongsTo(User, { foreignKey: "User_ID" });
User.hasMany(LogInformation);

//maintenance.js
Maintenance.belongsTo(Asset, { foreignKey: "Asset_ID" });
Asset.hasMany(Maintenance);

Maintenance.belongsTo(Vendor, { foreignKey: "Vendor_ID" });
Vendor.hasMany(Maintenance);

//software.js
Software.belongsTo(Asset, { foreignKey: "Asset_ID" });
Asset.hasMany(Software);

//softwareStatusOnDevice.js
SoftwareStatusOnDevice.belongsTo(Asset, { foreignKey: "Asset_ID" });
Asset.hasMany(SoftwareStatusOnDevice);

SoftwareStatusOnDevice.belongsTo(Software, { foreignKey: "Software_ID" });
Software.hasOne(SoftwareStatusOnDevice);

//user.js
User.belongsTo(Role, { foreignKey: "Role_ID" });
Role.hasMany(User);

User.belongsTo(Department, { foreignKey: "Department_ID" });
Department.hasMany(User);

const syncDatabase = async () => {
  try {
    await sequelize.sync({ force: true });
    console.log("Database synced successfully.");
  } catch (error) {
    console.error("Error syncing database:", error);
  }
};

// module.exports = {
//   syncDatabase
// }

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
