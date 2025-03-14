module.exports = {
  development: {
    username: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    dialect: 'mysql',
    dialectOptions: {
      ssl: { rejectUnauthorized: true }, // Bật SSL
    },
    logging: false, // Tắt log SQL để terminal không bị rối
  },
  test: {
    username: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    dialect: 'mysql',
    dialectOptions: {
      ssl: { rejectUnauthorized: true }, // Bật SSL
    },
    logging: false, // Tắt log SQL để terminal không bị rối
  },
  production: {
    username: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    dialect: 'mysql',
    dialectOptions: {
      ssl: { rejectUnauthorized: true }, // Bật SSL
    },
    logging: false, // Tắt log SQL để terminal không bị rối
  },
};
