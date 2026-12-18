const express = require("express");
const router = express.Router();
const { upload } = require("../middlewares/uploader");
const { uploadImage } = require("../controller/upload.controller");

router.post("/", upload.single("image"), uploadImage)

module.exports = router