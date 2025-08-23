const connection = require("../utils/db-connection");
const User = require("../Models/userModel");

const getUsers = async (req, res) => {
  try {
    const users = await User.findAll();
    res.status(200).send(users);
  } catch (error) {
    console.log(error);
    res.status(500).send("Unable to find all users");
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
    res.status(201).send(`User ${name} has been created`);
  } catch (error) {
    console.log(error.message);
    res.status(500).send("Unable to make an entry");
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

module.exports = {
  getUsers,
  addUser,
};
