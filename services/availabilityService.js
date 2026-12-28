const { Op } = require("sequelize");
const { Availability, Booking } = require("../models");

const setAvailability = async (providerId, { dayOfWeek, startTime, endTime }) => {
  await Availability.destroy({ where: { providerId, dayOfWeek } });
  return Availability.create({ providerId, dayOfWeek, startTime, endTime });
};

const getFreeSlots = async (providerId, date) => {
  const dayOfWeek = new Date(date).getUTCDay();
  const hours = await Availability.findOne({ where: { providerId, dayOfWeek } });
  if (!hours) return [];

  const bookings = await Booking.findAll({
    where: { providerId, status: { [Op.ne]: "cancelled" } },
  });

  const slots = [];
  const length = 30 * 60 * 1000; // 30 minutes
  let start = new Date(`${date}T${hours.startTime}Z`).getTime();
  const close = new Date(`${date}T${hours.endTime}Z`).getTime();

  while (start + length <= close) {
    const end = start + length;
    const taken = bookings.some((b) => start < b.endAt && end > b.startAt);

    if (!taken && start > Date.now()) {
      slots.push(new Date(start).toISOString());
    }
    start = end;
  }

  return slots;
};

module.exports = { setAvailability, getFreeSlots };