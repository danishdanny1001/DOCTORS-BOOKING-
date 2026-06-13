const mongoose = require("mongoose");
const { specializationList, days, gender } = require("../utils/constants");

const doctorSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, default: "doctor" },
    specialization: {
      type: String,
      required: true,
      enum: specializationList,
    },
    experience: { type: Number, required: true },
    availableSlots: [
      {
        day: {
          type: String,
          required: true,
          enum: days,
        },
        slots: [
          {
            startTime: { type: String, required: true },
            endTime: { type: String, required: true },
          },
        ],
      },
    ],
    phone: { type: String, required: true },
    location: { type: String },
    gender: { type: String, enum: gender },
    isActive: { type: Boolean, default: true },
    resetOtp: { type: Number },
    resetOtpExpiry: { type: Date },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Doctor", doctorSchema);
