const express = require("express")
const router = express.Router();
const authorizationJanitor = require("../middleware/authorizationJanitor");
const multer = require("multer");
const upload = multer();
const imageScan = require("../utils/imageScan");
const formSubmissionScanJanitor = require("../utils/janitor/formSubmissionScanJanitor");

router
    .post("/upload-image", upload.single("image"), authorizationJanitor, imageScan)
    .post("/submit-data", authorizationJanitor, formSubmissionScanJanitor);


module.exports = router;
