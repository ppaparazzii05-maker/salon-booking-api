const User = require("./users");
const Service = require("./services");
const Availability = require("./availability");
const Booking = require("./bookings");

// a stylist has many services and working times
User.hasMany(Service, { foreignKey: "providerId" });
User.hasMany(Availability, { foreignKey: "providerId" });

// a booking has a customer, a stylist and a service
Booking.belongsTo(User, { as: "customer", foreignKey: "customerId" });
Booking.belongsTo(User, { as: "provider", foreignKey: "providerId" });
Booking.belongsTo(Service, { foreignKey: "serviceId" });

module.exports = { User, Service, Availability, Booking };