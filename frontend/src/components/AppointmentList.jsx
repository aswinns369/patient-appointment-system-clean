import { useEffect, useState } from "react";
import API from "../services/api";

export default function AppointmentList() {
  const [appointments, setAppointments] = useState([]);

  const load = () => {
    API.get("/appointments").then(res => setAppointments(res.data));
  };

  useEffect(load, []);

  const updateStatus = (id, status) => {
    API.put(`/appointments/${id}`, { status }).then(load);
  };

  const cancel = (id) => {
    API.delete(`/appointments/${id}`).then(load);
  };

  return (
    <div>
      <h3>Appointments</h3>
      <ul>
        {appointments.map(a => (
          <li key={a._id}>
            {a.patientId.name} – {new Date(a.appointmentDate).toDateString()} – {a.status}
            <button onClick={() => updateStatus(a._id, "completed")}>Complete</button>
            <button onClick={() => cancel(a._id)}>Cancel</button>
          </li>
        ))}
      </ul>
    </div>
  );
}