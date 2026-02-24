const express = require("express");
const router = express.Router();
const { signup, login, getProfile } = require("../controllers/AuthControllers");
const { protect } = require("../middleware/authmiddleware");

router.post("/signup", signup);
router.post("/login", login);
router.get("/profile", protect, getProfile);

module.exports = router;
