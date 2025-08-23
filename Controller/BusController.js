const connection = require("../utils/db-connection");

const getBuses = (req, res) => {
  const seats = req.params.seats;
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
};

const addBus = (req, res) => {
  const { busNumber, totalSeats, availableSeats } = req.body;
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
};

module.exports = {
  getBuses,
  addBus,
};
