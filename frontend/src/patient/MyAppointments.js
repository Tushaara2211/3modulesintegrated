import { useEffect, useState } from "react";
import "../styles/patient.css";

function MyAppointments() {
  const patient = JSON.parse(localStorage.getItem("patient"));
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    fetch(`http://localhost:8080/api/appointments/${patient.id}`)
      .then(res => res.json())
      .then(setAppointments);
  }, [patient.id]);

  return (
    <div className="card">
      <h3>My Appointments</h3>

      <table>
        <thead>
          <tr>
            <th>Doctor ID</th>
            <th>Date</th>
            <th>Time</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {appointments.map(a => (
            <tr key={a.appointmentId}>
              <td>{a.doctorId}</td>
              <td>{a.appointmentDate}</td>
              <td>{a.appointmentTime}</td>
              <td>
                <span className={`badge ${a.status.toLowerCase()}`}>
                  {a.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default MyAppointments;
