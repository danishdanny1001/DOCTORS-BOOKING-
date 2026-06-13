const bcrypt = require("bcrypt");
const User = require("../modals/UserModals");
const Doctor = require("../modals/DoctorModal");

// Create Doctor
const createDoctor = async (req, res) => {
  try {
    const isUserExist = await User.findOne({ email: req.body.email });
    const isDoctorExist = await Doctor.findOne({ email: req.body.email });
    if (isDoctorExist) {
      return res.status(401).json({
        message: "Doctor already exist",
        success: false,
      });
    }

    if (isUserExist) {
      return res.status(401).json({
        message: "Email already exist in User",
        success: false,
      });
    }
    const hashedPassword = await bcrypt.hash(req.body.password, 10);
    req.body.password = hashedPassword;
    const newUser = new Doctor(req.body);
    await newUser.save();
    res.status(201).json({
      message: "Doctor created successfully",
      success: true,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
      success: false,
    });
  }
};

// Get Docters List

const getAllDoctors = async (req, res) => {
  try {
    const { specialization, search, date } = req.query;
    let filter = {};
    if (specialization) {
      filter.specialization = specialization;
    }

    if (search) {
      filter.$or = [
        {
          name: { $regex: search, $options: "i" },
        },
        {
          specialization: { $regex: search, $options: "i" },
        },
      ];
    }

    if (date) {
      const dayName = new Date(date).toLocaleString("en-US", {
        weekday: "long",
      });
      filter["availableSlots.day"] = dayName;
    }

    const doctors = await Doctor.find(filter);
    res.status(200).json({
      message: "Doctors list fetch successfully",
      success: true,
      count: doctors.length,
      data: doctors,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
      success: false,
    });
  }
};

// Get Single Docter
const getSingleDoctor = async (req, res) => {
  try {
    const { id } = req.params;
    const doctor = await Doctor.findById(id);

    if (!doctor) {
      return res.status(404).json({
        message: "Doctor not found",
        success: false,
      });
    }

    res.status(200).json({
      message: "Single doctor Fetch successfully",
      success: true,
      doctor: doctor,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
      success: false,
    });
  }
};

// Update Single Docter
const updateDoctor = async (req, res) => {
  try {
    const { id } = req.params;
    const doctor = await Doctor.findById(id);

    if (!doctor) {
      return res.status(404).json({
        message: "Doctor not found",
        success: false,
      });
    }

    if (req.body.email && req.body.email !== doctor.email) {
      const existingEmail = await Doctor.findOne({ email: req.body.email });
      const existingUser = await User.findOne({ email: req.body.email });
      if (existingEmail) {
        return res.status(409).json({
          message: "Email is already taken by another doctor",
          success: false,
        });
      }

      if (existingUser) {
        return res.status(409).json({
          message: "Email is already taken by another patiant",
          success: false,
        });
      }
    }

    const updatedDoctor = await Doctor.findByIdAndUpdate(
      id,
      { $set: req.body },
      { new: true, runValidators: true }
    );

    res.status(200).json({
      message: "Doctor update successfully",
      success: true,
      doctor: updatedDoctor,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
      success: false,
    });
  }
};

// Delete Docter
const deleteDoctor = async (req, res) => {
  try {
    const { id } = req.params;
    const doctor = await Doctor.findByIdAndDelete(id);

    if (!doctor) {
      return res.status(404).json({
        message: "Doctor not found",
        success: false,
      });
    }

    res.status(200).json({
      message: "Doctor delete successfully",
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
  createDoctor,
  getAllDoctors,
  getSingleDoctor,
  updateDoctor,
  deleteDoctor,
};
