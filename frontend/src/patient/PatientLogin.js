import { useState } from "react";
import API from "../api";

function PatientLogin() {

  const [id, setId] = useState("");
  const [password, setPassword] = useState("");

  const login = () => {
    fetch(`${API}/api/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, password })
    })
      .then(res => res.json())
      .then(data => {
        if (data) {
          localStorage.setItem("patient", JSON.stringify(data));
          window.location = "/patient/dashboard";
        } else {
          alert("Invalid Patient ID or Password");
        }
      });
  };

  return (
    <div className="login">
      <h2>Patient Login</h2>

      <input
        placeholder="Patient ID"
        onChange={e => setId(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        onChange={e => setPassword(e.target.value)}
      />

      <button onClick={login}>Login</button>
    </div>
  );
}

export default PatientLogin;
