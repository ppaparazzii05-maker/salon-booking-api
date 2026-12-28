const { Op } = require("sequelize");
const sequelize = require("../config/dataBase");
const { User, Service, Availability, Booking } = require("../models");

const createBooking = async (customerId, { serviceId, startAt }) => {
  const service = await Service.findByPk(serviceId);
  if (!service) return { status: 404, message: "Service not found" };

  const providerId = service.providerId;
  const start = new Date(startAt);
  const end = new Date(start.getTime() + service.durationMinutes * 60000);

  if (start < new Date()) {
    return { status: 400, message: "Time is in the past" };
  }

  const date = start.toISOString().slice(0, 10);
  const hours = await Availability.findOne({
    where: { providerId, dayOfWeek: start.getUTCDay() },
  });
  if (
    !hours ||
    start < new Date(`${date}T${hours.startTime}Z`) ||
    end > new Date(`${date}T${hours.endTime}Z`)
  ) {
    return { status: 400, message: "Outside working hours" };
  }

  return sequelize.transaction(async (transaction) => {
    // lock the stylist so two requests wait in line
    await User.findByPk(providerId, { transaction, lock: true });

    const clash = await Booking.findOne({
      where: {
        providerId,
        status: { [Op.ne]: "cancelled" },
        startAt: { [Op.lt]: end },
        endAt: { [Op.gt]: start },
      },
      transaction,
    });
    if (clash) return { status: 409, message: "Time already booked" };

    const booking = await Booking.create(
      { customerId, providerId, serviceId, startAt: start, endAt: end },
      { transaction }
    );
    return { status: 201, booking };
  });
};

const getBookings = async (user) => {
  if (user.role === "admin") {
    return Booking.findAll();
  }
  if (user.role === "provider") {
    return Booking.findAll({ where: { providerId: user.id } });
  }
  return Booking.findAll({ where: { customerId: user.id } });
};

const findBooking = async (id) => {
  return Booking.findByPk(id);
};

const nextStatus = {
  pending: ["confirmed", "cancelled"],
  confirmed: ["completed", "cancelled"],
  cancelled: [],
  completed: [],
};

const changeStatus = async (booking, status) => {
  if (!nextStatus[booking.status].includes(status)) {
    return null;
  }
  return booking.update({ status });
};


module.exports = { createBooking, getBookings, findBooking,changeStatus};