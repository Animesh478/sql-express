const express = require("express");
require("dotenv").config();
const sequelize = require("./utils/db-connection");
const userRoutes = require("./Routes/UserRoutes");
const busRoutes = require("./Routes/BusRoutes");
const busModel = require("./Models/busModel");
const userModel = require("./Models/userModel");
const bookingsModel = require("./Models/bookingsModel");
const paymentModel = require("./Models/paymentModel");

const app = express();

app.use(express.json());

app.use("/users", userRoutes);
app.use("/buses", busRoutes);
app.use("/payments", busRoutes);
app.use("/bookings", busRoutes);

// syncing the models and the database
sequelize
  .sync()
  .then(() => {
    console.log("Database and tables synced");
    app.listen(3000, () => {
      console.log("Server is running on port 3000");
    });
  })
  .catch((err) => {
    console.log(err.message);
  });
