const mongoose = require("mongoose");
const { appointmentStatus } = require("../utils/constants");
const appointmentSchema = new mongoose.Schema(
  {
    patient: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    doctor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Doctor",
      required: true,
    },
    date: {
      type: Date,
      required: true,
    },
    tokenNumber: {
      type: Number,
      default: null,
    },
    reason: {
      type: String,
    },
    status: {
      type: String,
      enum: appointmentStatus,
      default: "pending",
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Appointment", appointmentSchema);
