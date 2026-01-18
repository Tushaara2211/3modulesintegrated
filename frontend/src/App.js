import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./styles/dashboard.css";

/* ================= HOME ================= */
import Home from "./Home";

/* ================= PATIENT ================= */
import PatientLogin from "./patient/PatientLogin";
import PatientDashboard from "./patient/PatientDashboard";
import BookAppointment from "./patient/BookAppointment";
import MyAppointments from "./patient/MyAppointments";
import Prescriptions from "./patient/Prescriptions";
import Bills from "./patient/Bills";

/* ================= DOCTOR ================= */
import DoctorLogin from "./doctor/DoctorLogin";
import DoctorDashboard from "./doctor/DoctorDashboard";
import DoctorAppointments from "./doctor/DoctorAppointments";
import AddPrescription from "./doctor/AddPrescription";
import MedicalHistory from "./doctor/MedicalHistory";

/* ================= RECEPTION ================= */
import ReceptionLogin from "./reception/ReceptionLogin";
import ReceptionDashboard from "./reception/ReceptionDashboard";
import RegisterPatient from "./reception/RegisterPatient";
import ReceptionBookAppointment from "./reception/BookAppointment";
import DoctorAvailability from "./reception/DoctorAvailability";
import GenerateBill from "./reception/GenerateBill";
import UpdatePayment from "./reception/UpdatePayment";
import ReceptionRequests from "./reception/ReceptionRequests";

/* ================= ADMIN ================= */
import AdminLogin from "./admin/AdminLogin";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* ========= HOME ========= */}
        <Route path="/" element={<Home />} />

        {/* ========= PATIENT ========= */}
        <Route path="/patient" element={<PatientLogin />} />
        <Route path="/patient/dashboard" element={<PatientDashboard />} />
        <Route path="/patient/book" element={<BookAppointment />} />
        <Route path="/patient/appointments" element={<MyAppointments />} />
        <Route path="/patient/prescriptions" element={<Prescriptions />} />
        <Route path="/patient/bills" element={<Bills />} />

        {/* ========= DOCTOR ========= */}
        <Route path="/doctor" element={<DoctorLogin />} />
        <Route path="/doctor/dashboard" element={<DoctorDashboard />} />
        <Route path="/doctor/appointments" element={<DoctorAppointments />} />
        <Route path="/doctor/prescription" element={<AddPrescription />} />
        <Route path="/doctor/history" element={<MedicalHistory />} />

        {/* ========= RECEPTION ========= */}
        <Route path="/reception/login" element={<ReceptionLogin />} />
        <Route path="/reception/dashboard" element={<ReceptionDashboard />} />
        <Route path="/reception/register" element={<RegisterPatient />} />
        <Route path="/reception/book" element={<ReceptionBookAppointment />} />
        <Route path="/reception/doctors" element={<DoctorAvailability />} />
        <Route path="/reception/bill" element={<GenerateBill />} />
        <Route path="/reception/payment" element={<UpdatePayment />} />
        <Route path="/reception/requests" element={<ReceptionRequests />} />

        {/* ========= ADMIN ========= */}
        <Route path="/admin/login" element={<AdminLogin />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
