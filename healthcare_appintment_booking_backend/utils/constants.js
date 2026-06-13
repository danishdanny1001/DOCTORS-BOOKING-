const specializationList = [
  "General",
  "ENT",
  "Cardiologist",
  "Dermatologist",
  "Pediatrician",
  "Neurologist",
  "Orthopedic",
  "Gynecologist",
];

const days = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];
const gender = ["male", "female", "other"];
const appointmentStatus = ["pending", "confirmed", "completed", "cancelled"];

module.exports = { specializationList, days, gender, appointmentStatus };
