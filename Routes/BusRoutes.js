const express = require("express");
const router = express.Router();
const busController = require("../Controller/BusController");

router.get("/available/:seats", busController.getBuses);
router.post("/", busController.addBus);

module.exports = router;
