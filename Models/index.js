const sequelize = require("../utils/db-connection");
const busModel = require("./busModel");
const userModel = require("./userModel");
const bookingsModel = require("./bookingsModel");
const paymentModel = require("./paymentModel");
const associationModel = require("./association");

const initModels = async () => {
  try {
    await sequelize.sync();
    console.log("Database synced");
  } catch (error) {
    console.log(error);
  }
};

module.exports = {
  busModel,
  userModel,
  bookingsModel,
  paymentModel,
  associationModel,
  initModels,
  sequelize,
};
