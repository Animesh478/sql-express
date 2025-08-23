const connection = require("../utils/db-connection");

const getUsers = (req, res) => {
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
};

const addUser = (req, res) => {
  const { name, email } = req.body;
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
};

module.exports = {
  getUsers,
  addUser,
};
