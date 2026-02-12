import { useState } from "react";
import API from "../services/api";

export default function PatientForm({ onAdd }) {
  const [form, setForm] = useState({ name: "", age: "", gender: "" });

  const submit = async (e) => {
    e.preventDefault();
    await API.post("/patients", form);
    setForm({ name: "", age: "", gender: "" });
    onAdd();
  };

  return (
    <form onSubmit={submit} >
      <h3>Add Patient</h3>
      <input placeholder="Name" value={form.name}
        onChange={e => setForm({ ...form, name: e.target.value })} />
      <input placeholder="Age" type="number" value={form.age}
        onChange={e => setForm({ ...form, age: e.target.value })} />
      <input placeholder="Gender" value={form.gender}
        onChange={e => setForm({ ...form, gender: e.target.value })} />
      <button>Add</button>
    </form>
  );
}