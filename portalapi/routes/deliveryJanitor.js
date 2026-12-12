const express = require("express")
const router = express.Router()
const authorizationJanitor = require("../middleware/authorizationJanitor");
const sendMessageDelivery = require("../utils/sendMessageDelivery");
const fetchResidentsJanitor = require("../utils/janitor/fetchResidentsJanitor")
const deliveredTableJanitor = require("../utils/janitor/deliveredTableJanitor")
const checkDelivery = require("../utils/checkDelivery")

router
    .post("/residents", authorizationJanitor, fetchResidentsJanitor)

    .post("/sendMessage", authorizationJanitor, sendMessageDelivery)

    .get("/deliveredCorrespondence", authorizationJanitor, deliveredTableJanitor)

    .post("/checkDelivery", authorizationJanitor, checkDelivery);


module.exports = router;
