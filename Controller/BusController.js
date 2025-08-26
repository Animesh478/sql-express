const Bus = require("../Models/busModel");
const Booking = require("../Models/bookingsModel");
const User = require("../Models/userModel");
const { Op } = require("sequelize");

const getBuses = async (req, res) => {
  const seats = req.params.seats;
  const attributes = Bus.getAttributes();
  const columnNames = Object.keys(attributes);
  // const availableSeats = columnNames[3];
  try {
    const buses = await Bus.findAll({
      where: {
        availableSeats: { [Op.gt]: seats },
      },
    });
    res.status(200).json(buses);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: error.message });
  }

  /*
  const getBusesQuery = "SELECT * FROM buses WHERE availableSeats > ?";
  connection.execute(getBusesQuery, [seats], (err, result) => {
    if (err) {
      console.log(err.message);
      res.status(500).send(err.message);
      connection.end(); 
      return;
    }

    res.status(200).send(result);
  });
  */
};

const addBus = async (req, res) => {
  const { busNumber, totalSeats, availableSeats } = req.body;
  try {
    const bus = await Bus.create({ busNumber, totalSeats, availableSeats });
    res.status(201).json(bus);
  } catch (error) {
    console.log(error.message);
    res.status(500).json({ error: error.message });
  }

  /*
  const insertQuery = `INSERT INTO buses (busNumber, totalSeats, availableSeats) VALUES (?, ?, ?)`;

  connection.execute(
    insertQuery,
    [busNumber, totalSeats, availableSeats],
    (err) => {
      if (err) {
        console.log(err.message);
        res.status(500).send(err.message);
        connection.end();
        return;
      }
      res
        .status(200)
        .send(`Bus with bus number ${busNumber} successfully added`);
    }
  );
  */
};

const fetchBusWithUser = async (req, res) => {
  try {
    const busId = req.params.id * 1;
    // console.log(busId);
    const bookings = await Booking.findAll({
      where: {
        BusId: busId,
      },
      attributes: ["id", "seatNumber"],
      include: [
        {
          model: User,
          attributes: ["name", "email"],
        },
      ],
    });

    res.status(200).json({ bookings });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  getBuses,
  addBus,
  fetchBusWithUser,
};
