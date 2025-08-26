const express = require("express");
const router = express.Router();
const bookingController = require("../Controller/BookingController");

router.post("/", bookingController.createBooking);

module.exports = router;
