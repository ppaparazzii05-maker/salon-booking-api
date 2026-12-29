// const express = require("express");
// const sequelize = require("./config/dataBase");
// const authRoutes = require("./routes/authRoutes");
// const serviceRoutes = require("./routes/serviceRoutes");
// const availabilityRoutes = require("./routes/availabilityRoutes");
// const bookingRoutes = require("./routes/bookingRoutes");
// const errorHandler = require("./middlewares/errorHandler");
// const app = express();


// app.use(express.json());


// app.get("/", (req, res) => {
//   res.send("Welcome to my salon");
// });

// app.use("/auth", authRoutes);
// app.use(serviceRoutes);
// app.use(availabilityRoutes);
// app.use(bookingRoutes);
// app.use(errorHandler);

// sequelize.authenticate().then(() => {
//   console.log("Database connected");
// });

// app.listen(7000, (error) => {
//   if (error) {
//     console.log(error.message);
//     return;
//   }
//   console.log("Server is running on port 7000");
// });



const app = require("./app");
const sequelize = require("./config/dataBase");

sequelize.authenticate().then(() => {
  console.log("Database connected");
});

// app.listen(7000, (error) => {
//   if (error) {
//     console.log(error.message);
//     return;
//   }
//   console.log("Server is running on port 7000");
// });

const port = process.env.PORT || 7000;

app.listen(port, (error) => {
  if (error) {
    console.log(error.message);
    return;
  }
  console.log("Server is running on port " + port);
});