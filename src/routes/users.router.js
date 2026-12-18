const express = require("express");
const router = express.Router();
const {
	getUsers,
	updateUsers,
	deleteUsers,
	getUserById,
} = require("../controller/users");
const { register } = require("../controller/auth.controller");
const { verifyToken } = require("../middlewares/auth");

router.get("/", verifyToken, getUsers);
router.get("/:id", verifyToken, getUserById);
router.put("/:id", updateUsers);
router.delete("/:id", deleteUsers);

module.exports = router;
