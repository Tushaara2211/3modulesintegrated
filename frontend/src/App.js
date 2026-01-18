import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./Home";
import "./App.css";

/* PATIENT */
import PatientLogin from "./patient/PatientLogin";
import PatientDashboard from "./patient/PatientDashboard";
import BookAppointment from "./patient/BookAppointment";
import MyAppointments from "./patient/MyAppointments";
import Bills from "./patient/Bills";
import Prescriptions from "./patient/Prescriptions";

/* DOCTOR */
import DoctorLogin from "./doctor/DoctorLogin";
import DoctorDashboard from "./doctor/DoctorDashboard";
import DoctorAppointments from "./doctor/DoctorAppointments";
import MedicalHistory from "./doctor/MedicalHistory";

/* RECEPTION */
import ReceptionLogin from "./reception/ReceptionLogin";
import ReceptionDashboard from "./reception/ReceptionDashboard";
import RegisterPatient from "./reception/RegisterPatient";
import ReceptionRequests from "./reception/ReceptionRequests";
import GenerateBill from "./reception/GenerateBill";
import UpdatePayment from "./reception/UpdatePayment";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* HOME */}
        <Route path="/" element={<Home />} />

        {/* PATIENT */}
        <Route path="/patient/login" element={<PatientLogin />} />
        <Route path="/patient/dashboard" element={<PatientDashboard />} />
        <Route path="/patient/book" element={<BookAppointment />} />
        <Route path="/patient/appointments" element={<MyAppointments />} />
        <Route path="/patient/bills" element={<Bills />} />
        <Route path="/patient/prescriptions" element={<Prescriptions />} />

        {/* DOCTOR */}
        <Route path="/doctor/login" element={<DoctorLogin />} />
        <Route path="/doctor/dashboard" element={<DoctorDashboard />} />
        <Route path="/doctor/appointments" element={<DoctorAppointments />} />
        <Route path="/doctor/history" element={<MedicalHistory />} />

        {/* RECEPTION */}
        <Route path="/reception/login" element={<ReceptionLogin />} />
        <Route path="/reception/dashboard" element={<ReceptionDashboard />} />
        <Route path="/reception/register" element={<RegisterPatient />} />
        <Route path="/reception/requests" element={<ReceptionRequests />} />
        <Route path="/reception/bill" element={<GenerateBill />} />
        <Route path="/reception/payment" element={<UpdatePayment />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
