import { useEffect, useState } from "react";
import API from "../services/api";

export default function AppointmentForm({ onAdd }) {
  const [patients, setPatients] = useState([]);
  const [patientId, setPatientId] = useState("");
  const [date, setDate] = useState("");

  useEffect(() => {
    API.get("/patients").then(res => setPatients(res.data));
  }, []);

  const submit = async (e) => {
    e.preventDefault();
    await API.post("/appointments", {
      patientId,
      appointmentDate: date
    });
    setDate("");
    onAdd();
  };

  return (
    <form onSubmit={submit}>
      <h3>Book Appointment</h3>
      <select onChange={e => setPatientId(e.target.value)}>
        <option>Select Patient</option>
        {patients.map(p => (
          <option key={p._id} value={p._id}>{p.name}</option>
        ))}
      </select>
      <input type="date" value={date}
        onChange={e => setDate(e.target.value)} />
      <button>Book</button>
    </form>
  );
}