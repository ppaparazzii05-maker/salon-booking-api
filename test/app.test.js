const request = require("supertest");
const app = require("../app");
const sequelize = require("../config/dataBase");

afterAll(async () => {
  await sequelize.close();
});

test("home page works", async () => {
  const res = await request(app).get("/");
  expect(res.status).toBe(200);
});

test("cannot see services without login", async () => {
  const res = await request(app).get("/services");
  expect(res.status).toBe(401);
});