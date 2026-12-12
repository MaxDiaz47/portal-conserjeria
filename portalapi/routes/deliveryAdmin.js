const express = require("express")
const router = express.Router();
const authorizationAdmin = require("../middleware/authorizationAdmin");
const sendMessageDelivery = require("../utils/sendMessageDelivery");
const fetchResidentsAdmin = require("../utils/admin/fetchResidentsAdmin");
const deliveredTableAdmin = require("../utils/admin/deliveredTableAdmin")
const checkDelivery = require("../utils/checkDelivery")

router
    .post("/residents", authorizationAdmin, fetchResidentsAdmin)

    .post("/sendMessage", authorizationAdmin, sendMessageDelivery)

    .post("/deliveredCorrespondence", authorizationAdmin, deliveredTableAdmin)

    .post("/checkDelivery", authorizationAdmin, checkDelivery);


module.exports = router;
