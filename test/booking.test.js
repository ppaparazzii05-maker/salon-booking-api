const request = require("supertest");
const jwt = require("jsonwebtoken");
const app = require("../app");
const sequelize = require("../config/dataBase");
const { User, Service, Availability, Booking } = require("../models");

let stylist, customer, service;

const day = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
const date = day.toISOString().slice(0, 10);

beforeAll(async () => {
  const stamp = Date.now();
  stylist = await User.create({ name: "Test Stylist", email: `s${stamp}@test.com`, passwordHash: "test", role: "provider" });
  customer = await User.create({ name: "Test Customer", email: `c${stamp}@test.com`, passwordHash: "test", role: "customer" });
  service = await Service.create({ name: "Test Cut", durationMinutes: 30, price: 1000, providerId: stylist.id });
  await Availability.create({ providerId: stylist.id, dayOfWeek: day.getUTCDay(), startTime: "09:00", endTime: "17:00" });
});

afterAll(async () => {
  await Booking.destroy({ where: { providerId: stylist.id } });
  await Availability.destroy({ where: { providerId: stylist.id } });
  await service.destroy();
  await stylist.destroy();
  await customer.destroy();
  await sequelize.close();
});

test("two bookings at once: only one succeeds", async () => {
  const token = jwt.sign({ id: customer.id, role: "customer" }, process.env.JWT_SECRET);

  const book = () =>
    request(app)
      .post("/bookings")
      .set("Authorization", `Bearer ${token}`)
      .send({ serviceId: service.id, startAt: `${date}T10:00:00Z` });

  const [first, second] = await Promise.all([book(), book()]);

  expect([first.status, second.status].sort()).toEqual([201, 409]);
});