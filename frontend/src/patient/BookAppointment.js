import { useEffect, useState } from "react";
import API from "../api";

function BookAppointment() {

  const [doctors, setDoctors] = useState([]);
  const [appointments, setAppointments] = useState([]); // ✅ backend appointments
  const [requested, setRequested] = useState([]);
  const patient = JSON.parse(localStorage.getItem("patient"));

  // Fetch all doctors
  useEffect(() => {
    fetch(`${API}/doctor/all`)
      .then(res => res.json())
      .then(data => setDoctors(data));
  }, []);

  // Fetch patient appointments
  useEffect(() => {
    fetch(`${API}/api/appointments/${patient.id}`)
      .then(res => res.json())
      .then(setAppointments);
  }, []);

const book = (doc) => {
  const appointment = {
    doctorId: doc.doctorId,
    patientId: patient.id,
    department: doc.department,
    appointmentDate: "2026-01-25",
    appointmentTime: "10:00",
    status: "REQUESTED"
  };

  fetch(`${API}/api/appointments`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(appointment)
  })
    .then(res => res.json())
    .then(saved => {
      // ✅ update appointments immediately
      setAppointments([...appointments, saved]);
    });
};



  return (
    <div>
      <h2>Book Appointment</h2>

      <table border="1" width="100%">
        <thead>
          <tr>
            <th>Doctor Name</th>
            <th>Specialist</th>
            <th>Department</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {doctors.map(doc => {

            // check if patient already has REQUESTED or ACCEPTED with this doctor
            const appt = appointments.find(
              a => a.doctorId === doc.doctorId &&
                  (a.status === "REQUESTED" || a.status === "ACCEPTED")
            );

            return (
              <tr key={doc.doctorId}>
                <td>{doc.doctorName}</td>
                <td>{doc.specialist}</td>
                <td>{doc.department}</td>
                <td>
                  <button
                    disabled={!!appt}
                    onClick={() => book(doc)}
                  >
                    {appt ? appt.status : "Book"}
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

    </div>
  );
}

export default BookAppointment;
