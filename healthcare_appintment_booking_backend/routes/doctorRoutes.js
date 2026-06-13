const express = require("express");
const { verifyTokenAndRole } = require("../middleware/authMiddleware");
const {
  createDoctor,
  deleteDoctor,
  getAllDoctors,
  getSingleDoctor,
  updateDoctor,
} = require("../controllers/doctorControllers");
const router = express.Router();

router.post("", verifyTokenAndRole(["admin"]), createDoctor);
router.get("", verifyTokenAndRole(["admin", "patient"]), getAllDoctors);
router.get("/:id", verifyTokenAndRole(["admin"]), getSingleDoctor);
router.put("/:id", verifyTokenAndRole(["admin", "doctor"]), updateDoctor);
router.delete("/:id", verifyTokenAndRole(["admin"]), deleteDoctor);

module.exports = router;
