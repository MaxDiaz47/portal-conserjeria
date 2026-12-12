const router = require("express").Router();
const validInfo = require("../middleware/validInfo");
const authorization = require("../middleware/authorizationJanitor");
const limitAttempts = require("../middleware/limitAttempts");
const Login = require("../utils/janitor/Login");
const isVerify = require("../utils/isVerify");

router
  .post("/login", limitAttempts, validInfo, Login)
  .post("/is-verify", authorization, isVerify);

module.exports = router;
