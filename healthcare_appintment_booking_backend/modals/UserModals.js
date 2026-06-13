const mongoose = require("mongoose");
const { gender } = require("../utils/constants");

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true, select: false, minlength: 8 },
    role: { type: String, enum: ["admin", "patient"], default: "patient" },
    weight: { type: Number },
    height: { type: Number },
    dob: { type: Date },
    phone: { type: String },
    location: { type: String },
    gender: { type: String, enum: gender },
    otp: { type: Number },
    otpExpiry: { type: Date },
    resetOtp: { type: Number },
    resetOtpExpiry: { type: Date },
    isVerified: { type: Boolean, default: false },
    createdAt: { type: Date, default: Date.now },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("User", userSchema);
