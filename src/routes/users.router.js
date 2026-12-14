const express = require("express");
const router = express.Router();
const {
	getUsers,
	addUsers,
	updateUsers,
	deleteUsers,
} = require("../controller/users");
const { register } = require("../controller/auth.controller");

router.get("/", getUsers);
router.put("/:id", updateUsers);
router.delete("/:id", deleteUsers);

module.exports = router;
