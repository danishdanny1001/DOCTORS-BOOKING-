const User = require("../modals/UserModals");
const Doctor = require("../modals/DoctorModal");

//get all patients
const getAllPatients = async (req, res) => {
  try {
    const patients = await User.find({ role: "patient" });
    res.status(200).json({
      message: "Patients list fetch successfully",
      success: true,
      count: patients.length,
      data: patients,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
      success: false,
    });
  }
};

//get single patient
const getSinglepatient = async (req, res) => {
  try {
    const { id } = req.params;
    const patient = await User.findById(id);

    if (!patient) {
      return res.status(404).json({
        message: "patient not found",
        success: false,
      });
    }

    res.status(200).json({
      message: "Single patient Fetch successfully",
      success: true,
      patient: patient,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
      success: false,
    });
  }
};

// Update Single patient
const updatepatient = async (req, res) => {
  try {
    const { id } = req.params;
    const patient = await User.findById(id);

    if (!patient) {
      return res.status(404).json({
        message: "patient not found",
        success: false,
      });
    }

    if (req.body.email && req.body.email !== patient.email) {
      const existingEmail = await Doctor.findOne({ email: req.body.email });
      const existingUser = await User.findOne({ email: req.body.email });
      if (existingEmail) {
        return res.status(409).json({
          message: "Email is already taken by another patient",
          success: false,
        });
      }

      if (existingUser) {
        return res.status(409).json({
          message: "Email is already taken ",
          success: false,
        });
      }
    }

    const updatedpatient = await User.findByIdAndUpdate(
      id,
      { $set: req.body },
      { new: true, runValidators: true }
    );

    res.status(200).json({
      message: "patient update successfully",
      success: true,
      patient: updatedpatient,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
      success: false,
    });
  }
};

// Delete patient
const deletePatient = async (req, res) => {
  try {
    const { id } = req.params;
    const patient = await User.findByIdAndDelete(id);

    if (!patient) {
      return res.status(404).json({
        message: "Patient not found",
        success: false,
      });
    }

    res.status(200).json({
      message: "Patient delete successfully",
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
  getAllPatients,
  getSinglepatient,
  updatepatient,
  deletePatient,
};
