const express = require("express")
const router = express.Router();
const authorizationAdmin = require("../middleware/authorizationJanitor");
const vehicleSettings = require("../utils/admin/vehicleSettings");
const notFrequentVehiclesAdmin = require("../utils/admin/notFrequentVehiclesAdmin");
const fetchParkingSlotAdmin = require("../utils/admin/fetchParkingSlotAdmin");
const frequentVehicles = require("../utils/frequentVehicles");
const deleteParking = require("../utils/deleteParking");

router
    .post("/vehicleSettings", authorizationAdmin, vehicleSettings)

    .post("/frequentVehicles", authorizationAdmin, frequentVehicles)

    .post("/notfrequentVehicles", authorizationAdmin, notFrequentVehiclesAdmin)

    .post("/fetchParkingSlot", authorizationAdmin, fetchParkingSlotAdmin)

    .post("/deleteParking", authorizationAdmin, deleteParking);

module.exports = router;
