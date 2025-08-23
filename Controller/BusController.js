const Bus = require("../Models/busModel");
const { Op } = require("sequelize");

const getBuses = async (req, res) => {
  const seats = req.params.seats;
  const attributes = Bus.getAttributes();
  const columnNames = Object.keys(attributes);
  const availableSeats = columnNames[3];
  try {
    const buses = await Bus.findAll({
      where: {
        availableSeats: { [Op.gt]: seats },
      },
    });
    res.status(200).send(buses);
  } catch (error) {
    console.log(error);
    res.status(500).send("Unable to find buses");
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
    res.status(201).send(`Bus: ${busNumber} has been created`);
  } catch (error) {
    console.log(error.message);
    res.status(500).send("Unable to make an entry");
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

module.exports = {
  getBuses,
  addBus,
};
