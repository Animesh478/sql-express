const Booking = require("./bookingsModel");
const Bus = require("./busModel");
const Payment = require("./paymentModel");
const User = require("./userModel");

// user and booking association
// one to many
User.hasMany(Booking);
Booking.belongsTo(User);

Bus.hasMany(Booking);
Booking.belongsTo(Bus);

Booking.hasOne(Payment);
Payment.belongsTo(Booking);

module.exports = {
  User,
  Booking,
  Bus,
  Payment,
};
