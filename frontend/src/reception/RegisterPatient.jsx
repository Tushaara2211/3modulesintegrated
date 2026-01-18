import { useState } from "react";

function RegisterPatient() {

  const [patient, setPatient] = useState({
    name: "",
    age: "",
    gender: "",
    phone: ""
  });

  const [result, setResult] = useState(null);

  const save = () => {
  fetch("http://localhost:8080/reception/patient", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(patient)
  })
    .then(res => {
      if (!res.ok) {
        throw new Error("Patient already exists");
      }
      return res.json();
    })
    .then(data => {
      setResult(data);
    })
    .catch(() => {
      alert("Patient already registered with this phone number");
    });
};


  return (
    <div className="card">
      <h3>Register Patient</h3>

      <input
        placeholder="Name"
        onChange={e => setPatient({ ...patient, name: e.target.value })}
      />

      <input
        placeholder="Age"
        onChange={e => setPatient({ ...patient, age: e.target.value })}
      />

      <input
        placeholder="Gender"
        onChange={e => setPatient({ ...patient, gender: e.target.value })}
      />

      <input
        placeholder="Phone"
        onChange={e => setPatient({ ...patient, phone: e.target.value })}
      />

      <button onClick={save}>Save</button>

      {/* 🔐 SHOW GENERATED ID & PASSWORD */}
      {result && (
        <div style={{ marginTop: "15px", background: "#eef", padding: "10px" }}>
          <p><b>Patient ID:</b> {result.id}</p>
          <p><b>Password:</b> {result.password}</p>
          <p style={{ color: "red" }}>
            ⚠️ Note: Share these details with patient
          </p>
        </div>
      )}
    </div>
  );
}

export default RegisterPatient;
