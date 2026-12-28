const { Sequelize } = require("sequelize");
require('dotenv').config()
const sequelize = new Sequelize(process.env.DATABASE_URL,{
    dialect:'postgres'
});

// // const sequelize = new Sequelize(
//   process.env.DATABASE_NAME,
//   process.env.DATABASE_USER,
//   process.env.DATABASE_PASSWORD,
//   {  
//     host: process.env.DATABASE_HOST || 'localhost',
//     dialect: process.env.DB_DIALECT || "postgres",
//     port: process.env.DATABASE_PORT || process.env.DB_PORT || 5433,
//   }
// );
module.exports = sequelize;