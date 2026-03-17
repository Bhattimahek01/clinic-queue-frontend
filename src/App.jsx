//this is app.jsx page from routing
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { Toaster } from "react-hot-toast";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";

import BookAppointment from "./pages/patient/BookAppointment";
import MyAppointments from "./pages/patient/MyAppointments";
import AppointmentDetails from "./pages/patient/AppointmentDetails";
import MyPrescriptions from "./pages/patient/MyPrescriptions";
import MyReports from "./pages/patient/MyReports";

import Queue from "./pages/receptionist/Queue";

import DoctorQueue from "./pages/doctor/DoctorQueue";
import AddPrescription from "./pages/doctor/AddPrescription";
import AddReport from "./pages/doctor/AddReport";

import ClinicInfo from "./pages/admin/ClinicInfo";
import Users from "./pages/admin/Users";

import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <AuthProvider>
      <Toaster position="top-center" reverseOrder={false} />
      <BrowserRouter>
        <Routes>

        <Route path="/" element={<Login />} />

        <Route path="/dashboard" element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        } />

        {/* PATIENT */}
        <Route path="/book" element={
          <ProtectedRoute role="patient">
            <BookAppointment />
          </ProtectedRoute>
        } />

        <Route path="/appointments" element={
          <ProtectedRoute role="patient">
            <MyAppointments />
          </ProtectedRoute>
        } />

        <Route path="/appointments/:id" element={
          <ProtectedRoute role="patient">
            <AppointmentDetails />
          </ProtectedRoute>
        } />

        <Route path="/prescriptions" element={
          <ProtectedRoute role="patient">
            <MyPrescriptions />
          </ProtectedRoute>
        } />

        <Route path="/reports" element={
          <ProtectedRoute role="patient">
            <MyReports />
          </ProtectedRoute>
        } />

        {/* RECEPTIONIST */}
        <Route path="/queue" element={
          <ProtectedRoute role="receptionist">
            <Queue />
          </ProtectedRoute>
        } />

        {/* DOCTOR */}
        <Route path="/doctor" element={
          <ProtectedRoute role="doctor">
            <DoctorQueue />
          </ProtectedRoute>
        } />

        {/* ADMIN */}
        <Route path="/admin/clinic" element={
          <ProtectedRoute role="admin">
            <ClinicInfo />
          </ProtectedRoute>
        } />

        <Route path="/admin/users" element={
          <ProtectedRoute role="admin">
            <Users />
          </ProtectedRoute>
        } />

      </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;