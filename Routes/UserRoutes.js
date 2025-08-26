const express = require("express");
const router = express.Router();
const userController = require("../Controller/UserController");

router.get("/", userController.getUsers);
router.post("/", userController.addUser);
router.get("/:id/bookings", userController.fetchUserWithBus);
// router.get("/:id/bookings");

module.exports = router;
