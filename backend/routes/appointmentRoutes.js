const router = require("express").Router();
const {
  createAppointment,
  getAppointments,
  updateStatus,
  deleteAppointment
} = require("../controllers/appointmentController");

router.post("/", createAppointment);
router.get("/", getAppointments);
router.put("/:id", updateStatus);
router.delete("/:id", deleteAppointment);

module.exports = router;