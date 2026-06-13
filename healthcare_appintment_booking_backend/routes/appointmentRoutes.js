const express = require("express");
const router = express.Router();
const {
  verifyTokenAndRole,
  verifyToken,
} = require("../middleware/authMiddleware");
const {
  createAppointment,
  confirmAppointment,
  getAppointments,
  getSingleAppointment,
  deleteAppointment,
} = require("../controllers/appointmentControllers");

router.post("/", verifyTokenAndRole(["patient"]), createAppointment);
router.get("/", verifyToken, getAppointments);
router.get("/:id", verifyToken, getSingleAppointment);
router.put(
  "/:id/confirm",
  verifyTokenAndRole(["admin", "doctor"]),
  confirmAppointment
);
router.delete(
  "/:id",
  verifyTokenAndRole(["admin", "patient"]),
  deleteAppointment
);

module.exports = router;
