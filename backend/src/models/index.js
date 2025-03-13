const sequelize = require("../config/db");
const { Sequelize } = require("sequelize");

const db = {};
db.sequelize = sequelize;
db.Sequelize = Sequelize;

db.asset = require('./asset')(sequelize, Sequelize);
db.assetType = require('./assetType')(sequelize, Sequelize);
db.department = require('./department')(sequelize, Sequelize);
db.location = require('./location')(sequelize, Sequelize);
db.logInformation = require('./logInformation')(sequelize, Sequelize);
db.maintenance = require('./maintenance')(sequelize, Sequelize);
db.role = require('./role')(sequelize, Sequelize);
db.software = require('./software')(sequelize, Sequelize);
db.softwareStatusOnDevice = require('./softwareStatusOnDevice')(sequelize, Sequelize);
db.user = require('./user')(sequelize, Sequelize);
db.vendor = require('./vendor')(sequelize, Sequelize);

//asset.js
db.asset.belongsTo(db.assetType, { 
  foreignKey: 'Asset_Type_ID',
  onDelete: 'SET NULL',
  onUpdate: 'CASCADE',
});
db.asset.belongsTo(db.location, { 
  foreignKey: 'Location_ID',
  onDelete: 'SET NULL',
  onUpdate: 'CASCADE',
});
db.asset.belongsTo(db.vendor, { 
  foreignKey: 'Vendor_ID',
  onDelete: 'SET NULL',
  onUpdate: 'CASCADE',
});

//logInformation.js
db.logInformation.belongsTo(db.user, { 
  foreignKey: 'User_ID',
  onDelete: 'SET NULL',
  onUpdate: 'CASCADE',
});
db.logInformation.belongsTo(db.asset, {
  foreignKey: 'Asset_ID',
  onDelete: 'SET NULL',
  onUpdate: 'CASCADE',
});

//maintenance.js
db.maintenance.belongsTo(db.asset, {
  foreignKey: 'Asset_ID',
  onDelete: 'SET NULL',
  onUpdate: 'CASCADE',
});
db.maintenance.belongsTo(db.vendor, {
  foreignKey: 'Vendor_ID',
  onDelete: 'SET NULL',
  onUpdate: 'CASCADE',
});

//software.js
db.software.belongsTo(db.asset, {
  foreignKey: 'Asset_ID',
  onDelete: 'SET NULL',
  onUpdate: 'CASCADE',
});

//softwareStatusOnDevice.js
db.softwareStatusOnDevice.belongsTo(db.asset, {
  foreignKey: 'Asset_ID',
  onDelete: 'SET NULL',
  onUpdate: 'CASCADE',
});
db.softwareStatusOnDevice.belongsTo(db.software, {
  foreignKey: 'Software_ID',
  onDelete: 'SET NULL',
  onUpdate: 'CASCADE',
});

//user.js
db.user.belongsTo(db.role, {
  foreignKey: 'Role_ID',
  onDelete: 'SET NULL',
  onUpdate: 'CASCADE',
});
db.user.belongsTo(db.department, {
  foreignKey: 'Department_ID',
  onDelete: 'SET NULL',
  onUpdate: 'CASCADE',
});


const syncDatabase = async () => {
  try {
    await db.sequelize.sync({ force: true });
    console.log("Database synced successfully.");
  } catch (error) {
    console.error("Error syncing database:", error);
  }
};

module.exports = syncDatabase;
