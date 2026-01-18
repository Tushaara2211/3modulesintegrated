import { useState } from "react";

function ReceptionBookAppointment() {
  const [data, setData] = useState({});

  const book = () => {
    fetch("http://localhost:8080/api/appointments", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    })
      .then(() => alert("Appointment Booked"));
  };

  return (
    <div className="card">
      <h3>Book Appointment</h3>
      <input placeholder="Patient ID" onChange={e=>setData({...data,patientId:e.target.value})}/>
      <input placeholder="Doctor ID" onChange={e=>setData({...data,doctorId:e.target.value})}/>
      <input placeholder="Date" onChange={e=>setData({...data,date:e.target.value})}/>
      <input placeholder="Time" onChange={e=>setData({...data,time:e.target.value})}/>
      <button onClick={book}>Book</button>
    </div>
  );
}

export default ReceptionBookAppointment;
