const { DataTypes } = require("sequelize");
const sequelize = require("../config/dataBase");

const Availability = sequelize.define("Availability", {
  providerId: { type: DataTypes.INTEGER, allowNull: false },
  dayOfWeek: { type: DataTypes.INTEGER, allowNull: false, validate: {min : 0, max :6} },
  startTime: { type: DataTypes.TIME, allowNull: false },
  endTime: { type: DataTypes.TIME, allowNull: false },
});

module.exports = Availability;