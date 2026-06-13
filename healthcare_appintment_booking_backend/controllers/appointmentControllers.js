const AppointmentModal = require("../modals/AppointmentModal");
const DoctorModal = require("../modals/DoctorModal");
const PatientModal = require("../modals/UserModals");
const { sendEmail } = require("../utils/handleSendEmail");

const createAppointment = async (req, res) => {
  try {
    const { patient, doctor, date, reason } = req.body;
    if (!patient || !doctor || !date) {
      return res.status(400).json({
        message: "Patient, Doctor, and Date are required",
        success: false,
      });
    }

    const doctorDetails = await DoctorModal.findById(doctor);
    const patientDetails = await PatientModal.findById(patient);

    if (!doctorDetails) {
      return res.status(404).json({
        message: "Doctor not found",
        success: false,
      });
    }
    if (!patientDetails) {
      return res.status(404).json({
        message: "Invalid user found",
        success: false,
      });
    }
    const availableDays = doctorDetails.availableSlots.map((slot) => slot.day);
    const appointmentDay = new Date(date).toLocaleDateString("en-US", {
      weekday: "long",
    });

    if (!availableDays.includes(appointmentDay)) {
      return res.status(400).json({
        message: `Doctor is not available on ${appointmentDay}`,
        success: false,
      });
    }

    const existingAppointment = await AppointmentModal.findOne({
      patient,
      doctor,
      date: new Date(date),
      status: { $in: ["pending", "confirmed"] },
    });

    if (existingAppointment) {
      return res.status(400).json({
        message:
          "You already have an appointment with this doctor on this date",
        success: false,
      });
    }

    const newAppointment = new AppointmentModal({
      doctor,
      patient,
      reason,
      date: new Date(date),
      status: "pending",
    });

    await newAppointment.save();
    const html = `
    <h2>Appointment App - Appointment Created</h2>
    <h5>Appointment to ${doctorDetails.name} Created on ${date}</h5>
  `;
    await sendEmail({
      to: patientDetails.email,
      subject: `Appointment Created on ${date}`,
      html,
    });
    res.status(201).json({
      message: "Appointment created successfully",
      success: true,
      appointment: newAppointment,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
      success: false,
    });
  }
};

const confirmAppointment = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!["pending", "confirmed", "completed", "cancelled"].includes(status)) {
      return res.status(400).json({
        message: "Invalid status value",
        success: false,
      });
    }

    const appointment = await AppointmentModal.findById(id);
    const patientDetails = await PatientModal.findById(appointment.patient._id);
    if (!appointment) {
      return res.status(404).json({
        message: "Appointment not found",
        success: false,
      });
    }

    if (status === "confirmed" && appointment.status !== "confirmed") {
      const lastToken = await AppointmentModal.find({
        doctor: appointment.doctor,
        date: appointment.date,
        status: "confirmed",
      })
        .sort({ tokenNumber: -1 })
        .limit(1);

      const nextToken = lastToken.length > 0 ? lastToken[0].tokenNumber + 1 : 1;
      appointment.tokenNumber = nextToken;
    }
    const doctor = await DoctorModal.findById(appointment.doctor._id);
    appointment.status = status;
    await appointment.save();

    const html = `
    <h2>Appointment App - Appointment Confirmed</h2>
    <h5>Appointment to ${doctor.name} Created on ${appointment.date} is Confirmed</h5>
    <h3> Token Number is  ${appointment.tokenNumber}</h3>
  `;
    await sendEmail({
      to: patientDetails.email,
      subject: `Appointment Confirmed on ${appointment.date}`,
      html,
    });
    res.status(200).json({
      message: `Appointment ${status} successfully`,
      success: true,
      appointment,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
      success: false,
    });
  }
};

const getAppointments = async (req, res) => {
  try {
    const { patient, doctor, date } = req.query;
    const filter = {};
    if (patient) filter.patient = patient;
    if (doctor) filter.doctor = doctor;
    if (date) {
      filter.date = new Date(date);
    }

    const appointments = await AppointmentModal.find(filter)
      .populate("doctor", "name specialization")
      .populate("patient", "name email phone")
      .sort({ date: 1, tokenNumber: 1 });

    res.status(200).json({
      message: "Appointments fetched successfully",
      success: true,
      count: appointments.length,
      data: appointments,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
      success: false,
    });
  }
};

const getSingleAppointment = async (req, res) => {
  try {
    const { id } = req.params;
    const appointment = await AppointmentModal.findById(id)
      .populate("patient", "name email phone")
      .populate("doctor", "name specialization location")
      .exec();
    if (!appointment) {
      return res.status(404).json({
        message: "Appointment not found",
        success: false,
      });
    }

    res.status(200).json({
      message: "Appointment fetched successfully",
      success: true,
      data: appointment,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
      success: false,
    });
  }
};

const deleteAppointment = async (req, res) => {
  try {
    const { id } = req.params;
    const appointment = await AppointmentModal.findByIdAndDelete(id);
    if (!appointment) {
      return res.status(404).json({
        message: "Appointment not found",
        success: false,
      });
    }

    res.status(200).json({
      message: "Appointment deleted successfully",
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
  createAppointment,
  confirmAppointment,
  getAppointments,
  getSingleAppointment,
  deleteAppointment,
};
