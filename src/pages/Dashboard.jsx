import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";

function Dashboard() {

  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const [clinic, setClinic] = useState(null);

  // Fetch clinic info only for admin
  useEffect(() => {
    if (user?.role === "admin") {
      API.get("/admin/clinic")
        .then(res => setClinic(res.data));
        
      API.get("/admin/users")
        .then(res => {
           const users = res.data;
           const counts = {
             doctors: users.filter(u => u.role === 'doctor').length,
             receptionists: users.filter(u => u.role === 'receptionist').length,
             patients: users.filter(u => u.role === 'patient').length
           };
           setClinic(prev => ({ ...prev, ...counts }));
        });
    }
  }, [user]);

  if (!user) return <h3>Please login</h3>;

  return (
    <>
      {/* Main Content Area */}
      <main className="main-content container">
        <div className="mb-8">
          <h1 style={{ marginBottom: "0.5rem" }}>Welcome, {user.name}</h1>
          <p className="text-muted">Manage your daily tasks and view relevant information here.</p>
        </div>

        {/* ================= ADMIN ================= */}
        {user.role === "admin" && (
          <div className="grid md:grid-cols-2 gap-6">
            <div className="card">
              <div className="card-header">
                <div className="flex items-center gap-2 mb-2">
                  <div className="badge badge-primary">Admin</div>
                  <h2 className="card-title" style={{ margin: 0 }}>Clinic Details</h2>
                </div>
                <p className="text-muted text-sm">General identifying information about your clinic.</p>
              </div>
              
              {clinic ? (
                 <div className="flex flex-col gap-6">
                  <div className="card" style={{ backgroundColor: "white", padding: "1.5rem", borderRadius: "12px", boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)" }}>
                    <h2 className="text-xl font-bold mb-4">{clinic.name}</h2>
                    <div className="mb-4">
                      <span className="text-sm font-medium">Clinic code: </span>
                      <span style={{ backgroundColor: "var(--brand-100)", color: "var(--brand-700)", padding: "0.25rem 0.5rem", borderRadius: "4px", fontWeight: "bold", fontFamily: "monospace" }}>{clinic.code}</span>
                    </div>
                    <p className="text-sm text-muted mb-6">Share this code with patients, doctors, and receptionists so they can register and join your clinic.</p>
                    <div className="text-sm font-medium" style={{ color: "var(--text-secondary)" }}>
                      Users: {clinic.userCount || 0} &bull; Appointments: {clinic.appointmentCount || 0} &bull; Active Queue: {clinic.queueCount || 0}
                    </div>
                  </div>
                </div>
              ) : (
                <p className="text-muted">Loading clinic info...</p>
              )}
            </div>

            <div className="card">
              <div className="card-header">
                <h2 className="card-title">User Management</h2>
                <p className="text-muted text-sm">Add or modify roles within your clinic organization.</p>
              </div>
              <div className="flex flex-col gap-4">
                <button className="btn btn-secondary btn-full space-between" style={{ justifyContent: "space-between" }} onClick={() => navigate("/admin/users")}>
                  <div className="flex items-center gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
                    View All Users
                  </div>
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
                </button>
                <button className="btn btn-primary btn-full" style={{ justifyContent: "space-between" }} onClick={() => navigate("/admin/create")}>
                  <div className="flex items-center gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="19" x2="19" y1="8" y2="14"/><line x1="22" x2="16" y1="11" y2="11"/></svg>
                    Create New User
                  </div>
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ================= PATIENT ================= */}
        {user.role === "patient" && (
          <div>
            <h1 className="mb-8">Patient Dashboard</h1>
            <div className="card max-w-4xl" style={{ padding: "2rem" }}>
              <h2 className="text-xl font-bold mb-4">Welcome</h2>
              <p className="text-muted mb-8">Use the menu to book an appointment, view your appointments, prescriptions, or medical reports.</p>
              
              <div className="flex flex-wrap gap-4">
                <button className="btn btn-primary" style={{ padding: "0.75rem 1.5rem" }} onClick={() => navigate("/book")}>
                  Book Appointment
                </button>
                <button className="btn btn-secondary" style={{ padding: "0.75rem 1.5rem" }} onClick={() => navigate("/appointments")}>
                  My Appointments
                </button>
                <button className="btn btn-secondary" style={{ padding: "0.75rem 1.5rem" }} onClick={() => navigate("/prescriptions")}>
                  My Prescriptions
                </button>
                <button className="btn btn-secondary" style={{ padding: "0.75rem 1.5rem" }} onClick={() => navigate("/reports")}>
                  My Reports
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ================= RECEPTIONIST ================= */}
        {user.role === "receptionist" && (
          <div className="grid md:grid-cols-2 gap-6">
            <div className="card">
              <div className="card-header">
                <div className="flex items-center gap-2 mb-2">
                  <div className="badge badge-primary">Front Desk</div>
                  <h2 className="card-title" style={{ margin: 0 }}>Queue Management</h2>
                </div>
                <p className="text-muted text-sm">Manage arriving patients and update queue status efficiently.</p>
              </div>
              <div className="flex flex-col gap-4">
                <button className="btn btn-primary btn-full" style={{ justifyContent: "space-between", padding: "1.5rem 1rem" }} onClick={() => navigate("/queue")}>
                  <div className="flex items-center gap-2" style={{ fontSize: "1.2rem", fontWeight: "600" }}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 18a2 2 0 0 0-2-2H9a2 2 0 0 0-2 2"/><rect width="18" height="18" x="3" y="4" rx="2"/><circle cx="12" cy="10" r="2"/><line x1="8" x2="8" y1="2" y2="4"/><line x1="16" x2="16" y1="2" y2="4"/></svg>
                    Access Live Patient Queue
                  </div>
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ================= DOCTOR ================= */}
        {user.role === "doctor" && (
          <div className="grid md:grid-cols-2 gap-6">
            <div className="card" style={{ borderLeft: "4px solid var(--brand-500)" }}>
              <div className="card-header">
                <div className="flex items-center gap-2 mb-2">
                  <div className="badge badge-primary">Consultation Area</div>
                  <h2 className="card-title" style={{ margin: 0 }}>Today's Roster</h2>
                </div>
                <p className="text-muted text-sm">View and manage your scheduled patients for today.</p>
              </div>
              <div className="flex flex-col gap-4">
                <button className="btn btn-primary btn-full" style={{ justifyContent: "space-between", padding: "1.5rem 1rem" }} onClick={() => navigate("/doctor")}>
                  <div className="flex items-center gap-2" style={{ fontSize: "1.2rem", fontWeight: "600" }}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
                    Start Attending Patients
                  </div>
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </>
  );
}

export default Dashboard;