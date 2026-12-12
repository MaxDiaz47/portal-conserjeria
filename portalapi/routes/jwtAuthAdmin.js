const express = require("express")
const router = express.Router();
const validInfo = require("../middleware/validInfo");
const authorization = require("../middleware/authorizationAdmin");
const limitAttempts = require("../middleware/limitAttempts");
const isVerify = require("../utils/isVerify");
const Login = require("../utils/admin/Login");
const Register = require("../utils/admin/Register");


router
  .post("/register", validInfo, Register)

  .post("/login", limitAttempts, validInfo, Login)
  
  .post("/is-verify", authorization, isVerify);

module.exports = router;
