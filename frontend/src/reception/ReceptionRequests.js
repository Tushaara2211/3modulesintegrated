import { useEffect, useState } from "react";
import API from "../api";

function ReceptionRequests() {
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    fetch(`${API}/reception/appointments/requested`)
      .then(res => res.json())
      .then(setAppointments);
  }, []);

  const process = (id, accept) => {
  fetch(`${API}/reception/appointment/${id}/process?accept=${accept}`, {
    method: "PUT"
  })
    .then(res => res.json())
    .then(updatedAppointment => {
  setAppointments(prev =>
    prev.map(obj =>
      obj.appointment.appointmentId === id
        ? { ...obj, appointment: { ...obj.appointment, status: updatedAppointment.status } }
        : obj
    )
  );
});

};


  return (
    <div>
  <h3>Requested Appointments</h3>
  {appointments.length === 0 ? (
    <p>No requested appointments found</p>
  ) : (
    <table border="1" width="100%">
      <thead>
        <tr>
          <th>Patient ID</th>
          <th>Doctor</th>
          <th>Department</th>
          <th>Status</th>
          <th>Accepted Count</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        {appointments.map(obj => {
          if (!obj || !obj.appointment) return null;
          const a = obj.appointment;
          const count = obj.acceptedCount;

          return (
            <tr key={a.appointmentId}>
              <td>{a.patientId}</td>
              <td>{a.doctorId}</td>
              <td>{a.department}</td>
              <td>{a.status}</td>
              <td>{count} / 5</td>
              <td>
                {a.status === "REQUESTED" && (
                  <>
                    <button disabled={count >= 5} onClick={() => process(a.appointmentId, true)}>Accept</button>
                    <button onClick={() => process(a.appointmentId, false)}>Reject</button>
                  </>
                )}
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  )}
</div>

  );
}

export default ReceptionRequests;
