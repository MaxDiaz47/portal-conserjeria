const express = require("express")
const router = express.Router();
const authorizationAdmin = require("../middleware/authorizationAdmin");
const form_submission_manual = require("../utils/admin/formSubmissionManualAdmin");

router.post("/register_manual", authorizationAdmin, form_submission_manual);

module.exports = router;