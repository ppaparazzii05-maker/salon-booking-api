const { DataTypes } = require("sequelize");
const sequelize = require("../config/dataBase");

const Service = sequelize.define("Service", {
  name: { type: DataTypes.STRING, allowNull: false },
  durationMinutes: { type: DataTypes.INTEGER, allowNull: false, validate:{min :1}},
  price: { type: DataTypes.INTEGER, allowNull: false },
  providerId: { type: DataTypes.INTEGER, allowNull: false,},
});

module.exports = Service;