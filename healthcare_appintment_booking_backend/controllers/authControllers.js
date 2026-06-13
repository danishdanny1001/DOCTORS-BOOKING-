const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../modals/UserModals");
const Doctor = require("../modals/DoctorModal");
const { sendOtpEmail } = require("../utils/handleSendEmail");

// Create User
const createUser = async (req, res) => {
  try {
    const isUserExist = await User.findOne({ email: req.body.email });
    const isDoctorExist = await Doctor.findOne({ email: req.body.email });
    if (isDoctorExist) {
      return res.status(401).json({
        message: "Email already exist in Doctor",
        success: false,
      });
    }

    if (isUserExist) {
      return res.status(401).json({
        message: "User already exist",
        success: false,
      });
    }

    const otp = Math.floor(100000 + Math.random() * 900000);
    const otpExpiry = Date.now() + 10 * 60 * 1000;
    console.log(otp);

    const hashedPassword = await bcrypt.hash(req.body.password, 10);
    req.body.password = hashedPassword;
    req.body.otp = otp;
    req.body.otpExpiry = otpExpiry;
    req.body.isVerified = false;
    const newUser = new User(req.body);
    await newUser.save();

    await sendOtpEmail(req.body.email, otp);
    res.status(201).json({
      message:
        "User created successfully. Please verify OTP sent to your email.",
      success: true,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
      success: false,
    });
  }
};

const verifyOtp = async (req, res) => {
  try {
    const { email, otp } = req.body;
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({
        message: "User not found",
        success: false,
      });
    }

    if (user.isVerified) {
      return res.status(400).json({
        message: "User already verified",
        success: false,
      });
    }

    if (user.otp !== Number(otp) || Date.now() > user.otpExpiry) {
      return res.status(400).json({
        message: "Invalid or Expierd OTP",
        success: false,
      });
    }

    user.isVerified = true;
    user.otp = undefined;
    user.otpExpiry = undefined;

    await user.save();

    res.status(200).json({
      message: "OTP verified successfully",
      success: true,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
      success: false,
    });
  }
};

// Login User and doctors
const loginUser = async (req, res) => {
  try {
    // console.log(req.body);

    let user = await User.findOne({ email: req.body.email }).select(
      "+password"
    );
    if (!user) {
      user = await Doctor.findOne({ email: req.body.email }).select(
        "+password"
      );
    }

    if (!user) {
      return res.status(404).json({
        message: "User does not exist",
        success: false,
      });
    }

    const isValid = await bcrypt.compare(req.body.password, user.password);
    if (!isValid) {
      return res.status(401).json({
        message: "Invalid password",
        success: false,
      });
    }

    const token = jwt.sign(
      {
        userId: user._id,
        role: user.role,
      },
      process.env.SECRET_KEY,
      {
        expiresIn: "1d", // one day validity
      }
    );
    res.status(200).json({
      message: `${user?.role} Login successfully`,
      success: true,
      token: token,
      user,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
      success: false,
    });
  }
};

//reset password for user and Doctor
const requestResetPassword = async (req, res) => {
  try {
    const { email } = req.body;
    let user = await User.findOne({ email });
    if (!user) {
      user = await Doctor.findOne({ email });
    }

    if (!user) {
      return res.status(404).json({
        message: "User does not exist",
        success: false,
      });
    }

    const otp = Math.floor(100000 + Math.random() * 900000);
    const otpExpiry = Date.now() + 10 * 60 * 1000;
    user.resetOtp = otp;
    user.resetOtpExpiry = otpExpiry;
    await user.save();

    await sendOtpEmail(email, otp);

    res.status(200).json({
      message: "Password reset OTP sent to your email",
      success: true,
    });
  } catch (err) {
    res.status(500).json({
      message: err.message,
      success: false,
    });
  }
};

const resetPasswordWithOtp = async (req, res) => {
  try {
    const { email, otp, newPassword } = req.body;
    let user = await User.findOne({ email }).select("+password");
    if (!user) {
      user = await Doctor.findById({ email }).select("+password");
    }
    if (!user) {
      return res.status(404).json({
        message: "User not found",
        success: false,
      });
    }

    if (user.resetOtp !== Number(otp) || Date.now() > user.resetOtpExpiry) {
      return res.status(400).json({
        message: "Invalid or expired OTP",
        success: false,
      });
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);
    user.password = hashedPassword;
    user.resetOtp = undefined;
    user.resetOtpExpiry = undefined;

    await user.save();
    res.status(200).json({
      message: "Password reset successfully",
      success: true,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
      success: false,
    });
  }
};

module.exports = {
  loginUser,
  requestResetPassword,
  resetPasswordWithOtp,
  createUser,
  verifyOtp,
};
