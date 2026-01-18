import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/login.css";

function ReceptionLogin() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const login = () => {
    fetch("http://localhost:8080/reception/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password })
    })
      .then(res => res.text())
      .then(data => {
        if (data === "SUCCESS") {
          navigate("/reception/dashboard");
        } else {
          alert("Invalid Reception Login");
        }
      });
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <h2>Reception Login</h2>
        <input placeholder="Username" onChange={e => setUsername(e.target.value)} />
        <input type="password" placeholder="Password" onChange={e => setPassword(e.target.value)} />
        <button onClick={login}>Login</button>
      </div>
    </div>
  );
}

export default ReceptionLogin;
