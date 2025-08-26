const express = require("express");
require("dotenv").config();
const { initModels } = require("./Models/index");
const userRoutes = require("./Routes/UserRoutes");
const busRoutes = require("./Routes/BusRoutes");
const bookingRoutes = require("./Routes/BookingRoutes");

const app = express();

app.use(express.json());

app.use("/users", userRoutes);
app.use("/buses", busRoutes);
app.use("/bookings", bookingRoutes);

// syncing the models and the database
initModels();

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
