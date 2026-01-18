import { useNavigate } from "react-router-dom";

function ReceptionDashboard() {
  const nav = useNavigate();

  return (
    <div className="dashboard">
      <h2>Receptionist Dashboard</h2>

      <button onClick={() => nav("/reception/register")}>Register Patient</button>
      <button onClick={() => nav("/reception/requests")}>Appointment Requests</button>
      <button onClick={() => nav("/reception/bill")}>Generate Bill</button>
      <button onClick={() => nav("/reception/payment")}>Update Payment</button>
      
    </div>
  );
}

export default ReceptionDashboard;
