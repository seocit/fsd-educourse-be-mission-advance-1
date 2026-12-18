const express = require("express");
const { register, login, userVerification} = require("../controller/auth.controller");

const router = express.Router();

router.post("/register", register)
router.post("/login", login)
router.get("/user-verification", userVerification)

module.exports = router
