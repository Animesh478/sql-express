const express = require("express");
require("dotenv").config();
const connection = require("./utils/db-connection");
const userRoutes = require("./Routes/UserRoutes");
const busRoutes = require("./Routes/BusRoutes");

const app = express();

app.use(express.json());

app.use("/users", userRoutes);
app.use("/buses", busRoutes);

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
