// require('dotenv').config()
// module.exports={
//     development:{
//         use_env_variable:'DATABASE_URL',
//         dialect:'postgres'
//     }
// }

require("dotenv").config();

const settings = {
  use_env_variable: "DATABASE_URL",
  dialect: "postgres",
};

module.exports = {
  development: settings,
  production: settings,
};