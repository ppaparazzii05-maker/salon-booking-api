const express = require("express");
const authRoutes = require("./routes/authRoutes");
const serviceRoutes = require("./routes/serviceRoutes");
const availabilityRoutes = require("./routes/availabilityRoutes");
const bookingRoutes = require("./routes/bookingRoutes");
const errorHandler = require("./middlewares/errorHandler");
const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Welcome to my salon");
});

app.use("/auth", authRoutes);
app.use(serviceRoutes);
app.use(availabilityRoutes);
app.use(bookingRoutes);
app.use(errorHandler);

module.exports = app;