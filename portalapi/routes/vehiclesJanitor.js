const express = require("express")
const router = express.Router();
const authorizationJanitor = require("../middleware/authorizationJanitor");
const frequentVehicles = require("../utils/frequentVehicles");
const notFrequentVehiclesJanitor = require("../utils/janitor/notFrequentVehiclesJanitor");
const fetchParkingSlotJanitor = require("../utils/janitor/fetchParkingSlotJanitor");
const deleteParking = require("../utils/deleteParking");


router
    .post("/frequentVehicles", authorizationJanitor, frequentVehicles)

    .post("/notfrequentVehicles", authorizationJanitor, notFrequentVehiclesJanitor)

    .get("/fetchParkingSlot", authorizationJanitor, fetchParkingSlotJanitor)

    .post("/deleteParking", authorizationJanitor, deleteParking);

module.exports = router;
