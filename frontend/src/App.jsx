import PatientForm from "./components/PatientForm";
import AppointmentForm from "./components/AppointmentForm";
import AppointmentList from "./components/AppointmentList";

function App() {
  const reload = () => window.location.reload();

  return (
    <div>
      <h2>Patient Appointment Management</h2>
      <PatientForm onAdd={reload} />
      <AppointmentForm onAdd={reload} />
      <AppointmentList />
    </div>
  );
}

export default App;