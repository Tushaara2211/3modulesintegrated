import { useEffect, useState } from "react";
import API from "../api";

function DoctorAppointments() {
  const [appointments, setAppointments] = useState([]);
  const [selected, setSelected] = useState(null);
  const [diagnosis, setDiagnosis] = useState("");

  const doctorId = localStorage.getItem("doctorId");

  const loadAppointments = () => {
    if (!doctorId) return;

    fetch(`${API}/api/appointments/doctor/${doctorId}`)
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          setAppointments(data);
        } else {
          setAppointments([]);
        }
      })
      .catch(() => setAppointments([]));
  };

  useEffect(() => {
    loadAppointments();
  }, []);

  const completeAppointment = (appointmentId) => {
    fetch(`${API}/api/appointments/complete/${appointmentId}`, {
      method: "PUT"
    }).then(() => {
      loadAppointments();
    });
  };

  const saveDiagnosis = () => {
    if (!selected || diagnosis.trim() === "") {
      alert("Enter diagnosis");
      return;
    }

    fetch(`${API}/doctor/actions/diagnosis`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        appointmentId: selected.appointmentId,
        diagnosis: diagnosis
      })
    }).then(() => {
      alert("Diagnosis saved");
      setSelected(null);
      setDiagnosis("");
      loadAppointments();
    });
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Doctor Appointments</h2>

      {appointments.length === 0 && (
        <p>No appointments available</p>
      )}

      {appointments.map(a => (
        <div
          key={a.appointmentId}
          style={{
            border: "1px solid #ddd",
            borderRadius: 6,
            padding: 12,
            marginBottom: 12,
            background: a.status === "COMPLETED" ? "#f5f5f5" : "#fff"
          }}
        >
          <p><b>Patient ID:</b> {a.patientId}</p>
          <p><b>Department:</b> {a.department}</p>
          <p><b>Date:</b> {a.appointmentDate}</p>
          <p><b>Time:</b> {a.appointmentTime}</p>
          <p>
            <b>Status:</b>{" "}
            <span style={{ color: a.status === "COMPLETED" ? "green" : "orange" }}>
              {a.status}
            </span>
          </p>

          <button
            onClick={() => setSelected(a)}
            disabled={a.status === "COMPLETED"}
            style={{ marginRight: 10 }}
          >
            {a.status === "COMPLETED" ? "Diagnosis Saved" : "Add Diagnosis"}
          </button>

          <button
            onClick={() => completeAppointment(a.appointmentId)}
            disabled={a.status === "COMPLETED"}
          >
            {a.status === "COMPLETED" ? "Completed" : "Complete"}
          </button>
        </div>
      ))}

      {selected && (
        <div style={{ marginTop: 20 }}>
          <h3>Diagnosis for Patient {selected.patientId}</h3>

          <textarea
            rows={4}
            style={{ width: "100%" }}
            value={diagnosis}
            onChange={e => setDiagnosis(e.target.value)}
          />

          <br /><br />

          <button onClick={saveDiagnosis}>Save Diagnosis</button>
          <button
            onClick={() => {
              setSelected(null);
              setDiagnosis("");
            }}
            style={{ marginLeft: 10 }}
          >
            Cancel
          </button>
        </div>
      )}
    </div>
  );
}

export default DoctorAppointments;
