const { DataTypes } = require("sequelize");
const sequelize = require("../config/dataBase");


const User = sequelize.define("User", {
  name: DataTypes.STRING,
  email: { type: DataTypes.STRING, unique: true, validate:{isEmail:true} },
  passwordHash:{ type : DataTypes.STRING, allowNull:false},
  role: {type:DataTypes.ENUM("admin", "provider", "custormer"),
  allowNull : false,
  defaultValue : 'custormer'},
});

module.exports = User;