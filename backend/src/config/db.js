const { Sequelize } = require('sequelize');
require('dotenv').config();

// const sequelize = new Sequelize('test', '2A26yzM9J6WoUkA.root', 'eFcl1kh55xt7pPpP', {
//     host: 'gateway01.ap-southeast-1.prod.aws.tidbcloud.com',
//     port: 4000,
//     dialect: 'mysql',
//     dialectOptions: {
//         ssl: { rejectUnauthorized: true }, // Bật SSL
//     },
//     logging: false, // Tắt log SQL để terminal không bị rối
// });

const requiredEnv = ["DB_HOST", "DB_USER", "DB_PASSWORD", "DB_NAME", "DB_PORT"];
requiredEnv.forEach((key) => {
    if (!process.env[key]) {
        throw new Error(`❌ Missing required environment variable: ${key}`);
    }
});

const sequelize = new Sequelize(
    process.env.DB_NAME,
    process.env.DB_USER,
    process.env.DB_PASSWORD,
    {
        host: process.env.DB_HOST,
        port: Number(process.env.DB_PORT),
        dialect: 'mysql',
        dialectOptions: {
            ssl: { rejectUnauthorized: true }, // Bật SSL
        },
        logging: false, // Tắt log SQL để terminal không bị rối
    }
);

const connectDatabase = async () => {
    try {
        await sequelize.authenticate();
        console.log('Connection has been established successfully.');
    } catch (error) {
        console.error('Unable to connect to the database:', error);
    }
}

export default connectDatabase
