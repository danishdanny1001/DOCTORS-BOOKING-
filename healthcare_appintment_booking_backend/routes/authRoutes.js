const express = require("express");
const router = express.Router();
const {
  createUser,
  loginUser,
  requestResetPassword,
  resetPasswordWithOtp,
  verifyOtp,
} = require("../controllers/authControllers");

router.post("/user", createUser);
router.post("/user-verify", verifyOtp);
router.post("/login", loginUser);
router.post("/reset-password", requestResetPassword);
router.post("/reset-password/verify", resetPasswordWithOtp);

module.exports = router;
