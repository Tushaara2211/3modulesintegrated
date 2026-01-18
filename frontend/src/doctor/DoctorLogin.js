import { useState } from "react";
import API from "../api";

function DoctorLogin() {
  const [id, setId] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const login = () => {
    setError("");

    if (!id || !password) {
      setError("Please enter Doctor ID and Password");
      return;
    }

    fetch(`${API}/doctor/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        doctorId: Number(id),   // ✅ ensure number
        password: password
      })
    })
      .then(res => res.text())
      .then(result => {
        if (result === "SUCCESS") {
          localStorage.setItem("doctorId", id);   // ✅ key fix
          window.location.href = "/doctor/dashboard";
        } else {
          setError("Invalid Doctor ID or Password");
        }
      })
      .catch(() => {
        setError("Server error. Please try again");
      });
  };

  return (
    <div style={{ maxWidth: 400, margin: "50px auto" }}>
      <h2>Doctor Login</h2>

      <input
        type="number"
        placeholder="Doctor ID"
        value={id}
        onChange={e => setId(e.target.value)}
        style={{ width: "100%", marginBottom: 10 }}
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={e => setPassword(e.target.value)}
        style={{ width: "100%", marginBottom: 10 }}
      />

      <button onClick={login} style={{ width: "100%" }}>
        Login
      </button>

      {error && (
        <p style={{ color: "red", marginTop: 10 }}>
          {error}
        </p>
      )}
    </div>
  );
}

export default DoctorLogin;
