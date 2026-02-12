const Appointment = require("../models/Appointment");

exports.createAppointment = async (req, res) => {
  const { appointmentDate } = req.body;

  if (new Date(appointmentDate) < new Date()) {
    return res.status(400).json({ message: "Past dates not allowed" });
  }

  try {
    const appointment = await Appointment.create(req.body);
    res.status(201).json(appointment);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.getAppointments = async (req, res) => {
  const appointments = await Appointment.find().populate("patientId");
  res.json(appointments);
};

exports.updateStatus = async (req, res) => {
  const updated = await Appointment.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(updated);
};

exports.deleteAppointment = async (req, res) => {
  await Appointment.findByIdAndDelete(req.params.id);
  res.json({ message: "Appointment cancelled" });
};