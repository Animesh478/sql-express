const express = require("express");
const mysql = require("mysql2");
require("dotenv").config();

const app = express();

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

app.get("/", (req, res) => {
  res.send("hello world");
});

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
