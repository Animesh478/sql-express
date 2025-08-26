const connection = require("../utils/db-connection");
const User = require("../Models/userModel");
const Bus = require("../Models/busModel");
const Booking = require("../Models/bookingsModel");

const getUsers = async (req, res) => {
  try {
    const users = await User.findAll();
    res.status(200).json(users);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: error.message });
  }
  /*
  const getAllUsersQuery = "SELECT * FROM users";
  connection.execute(getAllUsersQuery, (err, result) => {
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

const addUser = async (req, res) => {
  const { name, email } = req.body;

  try {
    const user = await User.create({ name, email });
    res.status(201).json(user);
  } catch (error) {
    console.log(error.message);
    res.status(500).json({ error: error.message });
  }

  /*
  const insertQuery = `INSERT INTO users (name, email) VALUES (?, ?)`;

  connection.execute(insertQuery, [name, email], (err) => {
    if (err) {
      console.log(err.message);
      res.status(500).send(err.message);
      connection.end();
      return;
    }
    res.status(200).send(`User with name ${name} successfully added`);
  });
  */
};

const fetchUserWithBus = async (req, res) => {
  try {
    const userId = req.params.id * 1;
    const users = await Booking.findAll({
      where: {
        UserId: userId,
      },
      attributes: ["id", "seatNumber"],
      include: [
        {
          model: Bus,
          attributes: ["busNumber"],
        },
      ],
    });
    res.status(200).json({ users });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  getUsers,
  addUser,
  fetchUserWithBus,
};
