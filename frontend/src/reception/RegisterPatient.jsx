import { useState } from "react";
import "../styles/reception.css";

function RegisterPatient() {
  const [form, setForm] = useState({
    name: "",
    age: "",
    gender: "",
    phone: ""
  });

  const register = () => {
    fetch("http://localhost:8080/reception/patient", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
    })
      .then(res => res.json())
      .then(data => {
        alert(
          `Patient Registered Successfully\n\nPatient ID: ${data.id}\nPassword: ${data.password}`
        );
        setForm({ name: "", age: "", gender: "", phone: "" });
      })
      .catch(() => alert("Patient already exists"));
  };

  return (
    <div className="card">
      <h3>Register Patient</h3>

      <input placeholder="Name" value={form.name}
        onChange={e => setForm({ ...form, name: e.target.value })} />

      <input placeholder="Age" value={form.age}
        onChange={e => setForm({ ...form, age: e.target.value })} />

      <input placeholder="Gender" value={form.gender}
        onChange={e => setForm({ ...form, gender: e.target.value })} />

      <input placeholder="Phone" value={form.phone}
        onChange={e => setForm({ ...form, phone: e.target.value })} />

      <button onClick={register}>Register</button>
    </div>
  );
}

export default RegisterPatient;
