import { useEffect, useState } from "react";
import "../styles/reception.css";

function ReceptionRequests() {
  const [requests, setRequests] = useState([]);

  const load = () => {
    fetch("http://localhost:8080/reception/appointments/requested")
      .then(res => res.json())
      .then(setRequests);
  };

  useEffect(load, []);

  const process = (id, accept) => {
    fetch(`http://localhost:8080/reception/appointment/${id}/process?accept=${accept}`, {
      method: "PUT"
    }).then(() => load());
  };

  return (
    <div className="card">
      <h3>Appointment Requests</h3>

      {requests.length === 0 && <p>No pending requests</p>}

      {requests.map(r => (
        <div key={r.appointment.appointmentId} className="request-box">
          <p><b>Patient ID:</b> {r.appointment.patientId}</p>
          <p><b>Doctor ID:</b> {r.appointment.doctorId}</p>
          <p><b>Department:</b> {r.appointment.department}</p>
          <p><b>Accepted Today:</b> {r.acceptedCount}</p>

          <button className="accept" onClick={() =>
            process(r.appointment.appointmentId, true)}>
            Accept
          </button>

          <button className="reject" onClick={() =>
            process(r.appointment.appointmentId, false)}>
            Reject
          </button>
        </div>
      ))}
    </div>
  );
}

export default ReceptionRequests;
