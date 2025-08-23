const mysql = require("mysql2");
const { Sequelize } = require("sequelize");

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    dialect: "mysql",
  }
);

// testing the connection
(async () => {
  try {
    await sequelize.authenticate();
    console.log("Connection to database has been created");
  } catch (error) {
    console.log(error);
  }
})();

module.exports = sequelize;

/*
const connection = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  multipleStatements: true,
});

connection.connect((err) => {
  if (err) {
    console.log(err);
    return;
  }
  console.log("Connection has been created");

  const createUsers = `CREATE TABLE IF NOT EXISTS Users(
  id int AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(20),
  email VARCHAR(50)
  );`;

  const createBuses = `CREATE TABLE IF NOT EXISTS Buses(
  id int AUTO_INCREMENT PRIMARY KEY,
  busNumber int,
  totalSeats int,
  availableSeats int
  );`;

  const createBookings = `
  CREATE TABLE IF NOT EXISTS Bookings(
  id int AUTO_INCREMENT PRIMARY KEY,
  seatNumber int
  );`;

  const createPayments = `
  CREATE TABLE IF NOT EXISTS Payments(
  id int AUTO_INCREMENT PRIMARY KEY,
  amountPaid int,
  paymentStatus VARCHAR(50)
  );`;

  connection.execute(createUsers, (err) => {
    if (err) {
      console.log(err);
      connection.end();
      return;
    }
    console.log("Users Table is created");
  });
  connection.execute(createBuses, (err) => {
    if (err) {
      console.log(err);
      connection.end();
      return;
    }
    console.log("Buses Table is created");
  });
  connection.execute(createBookings, (err) => {
    if (err) {
      console.log(err);
      connection.end();
      return;
    }
    console.log("Bookings Table is created");
  });
  connection.execute(createPayments, (err) => {
    if (err) {
      console.log(err);
      connection.end();
      return;
    }
    console.log("Payments Table is created");
  });
});
*/
