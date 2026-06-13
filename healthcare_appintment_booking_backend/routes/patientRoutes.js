const express = require("express");
const { verifyTokenAndRole } = require("../middleware/authMiddleware");
const {
  deletePatient,
  getAllPatients,
  getSinglepatient,
  updatepatient,
} = require("../controllers/patientControllers");
const router = express.Router();

router.get("", verifyTokenAndRole(["admin"]), getAllPatients);
router.get("/:id", verifyTokenAndRole(["admin", "patient"]), getSinglepatient);
router.put("/:id", verifyTokenAndRole(["admin"]), updatepatient);
router.delete("/:id", verifyTokenAndRole(["admin"]), deletePatient);

module.exports = router;
