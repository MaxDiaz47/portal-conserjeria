const express = require("express")
const router = express.Router();
const authorizationJanitor = require("../middleware/authorizationJanitor");
const form_submission_manual = require("../utils/janitor/formSubmissionManual");

router.post("/register_manual", authorizationJanitor, form_submission_manual);

module.exports = router;
