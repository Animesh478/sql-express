const Booking = require("../Models/bookingsModel");
const User = require("../Models/userModel");
const Bus = require("../Models/busModel");

const createBooking = async (req, res) => {
  // {seatNo:10, userId:101}
  try {
    const { UserId, BusId, seatNumber } = req.body;
    const bus = await Bus.findByPk(BusId);

    if (!bus || bus.availableSeats <= 0) {
      return res.status(400).json({ error: "No seats available" });
    }

    const booking = await Booking.create({ UserId, BusId, seatNumber });
    await bus.update({ availableSeats: bus.availableSeats - 1 });

    res.status(201).json(booking);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  createBooking,
};
