const router = require("express").Router();
const authorization = require("../middleware/authorizationAdmin");
const validInfo = require("../middleware/validInfo");
const registerJanitor = require("../utils/admin/registerJanitor");

router.post("/register", validInfo, authorization, registerJanitor);

module.exports = router;