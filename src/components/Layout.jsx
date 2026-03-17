import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate, useLocation } from "react-router-dom";

function Layout({ children }) {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();

  if (!user) return null;

  return (
    <div className="app-layout" style={{ backgroundColor: "var(--bg-tertiary)", minHeight: "100vh" }}>
      {/* Global Navigation Bar */}
      <nav className="navbar">
        <div className="navbar-content">
          <div className="flex items-center gap-3">
            <div className="navbar-brand cursor-pointer" onClick={() => navigate("/dashboard")} style={{ cursor: "pointer", display: "flex", alignItems: "center", gap: "0.75rem" }}>
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>
                <path d="M12 5 9.04 7.96a2.17 2.17 0 0 0 0 3.08v0c.82.82 2.13.85 3 .07l2.07-1.9a2.82 2.82 0 0 1 3.79 0l2.96 2.66"/>
              </svg>
              <span className="font-bold">Clinic Queue</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted" style={{ opacity: 0.8 }}>{user.clinicName || "Clinic"}</span>
              <span className="badge badge-outline text-[10px]" style={{ padding: "1px 6px", textTransform: "lowercase", opacity: 0.7 }}>{user.role}</span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex gap-2">
              {user.role === "admin" && (
                <>
                  <button className="btn btn-outline" style={{ padding: "0.4rem 0.75rem", fontSize: "0.75rem" }} onClick={() => navigate("/dashboard")}>Dashboard</button>
                  <button className="btn btn-outline" style={{ padding: "0.4rem 0.75rem", fontSize: "0.75rem" }} onClick={() => navigate("/admin/users")}>Users</button>
                  <button className="btn btn-outline" style={{ padding: "0.4rem 0.75rem", fontSize: "0.75rem" }} onClick={() => navigate("/admin/clinic")}>Clinic Info</button>
                </>
              )}
              {user.role === "patient" && (
                <>
                  <button className="btn btn-ghost" style={{ fontSize: "0.875rem" }} onClick={() => navigate("/dashboard")}>Dashboard</button>
                  <button className="btn btn-ghost" style={{ fontSize: "0.875rem" }} onClick={() => navigate("/book")}>Book Appointment</button>
                  <button className="btn btn-ghost" style={{ fontSize: "0.875rem" }} onClick={() => navigate("/appointments")}>My Appointments</button>
                  <button className="btn btn-ghost" style={{ fontSize: "0.875rem" }} onClick={() => navigate("/prescriptions")}>My Prescriptions</button>
                  <button className="btn btn-ghost" style={{ fontSize: "0.875rem" }} onClick={() => navigate("/reports")}>My Reports</button>
                </>
              )}
              {user.role === "receptionist" && (
                <>
                  <button className="btn btn-ghost" style={{ fontSize: "0.875rem" }} onClick={() => navigate("/dashboard")}>Dashboard</button>
                  <button className="btn btn-ghost" style={{ fontSize: "0.875rem" }} onClick={() => navigate("/queue")}>Live Queue</button>
                </>
              )}
              {user.role === "doctor" && (
                <>
                  <button className="btn btn-ghost" style={{ fontSize: "0.875rem" }} onClick={() => navigate("/dashboard")}>Dashboard</button>
                  <button className="btn btn-ghost" style={{ fontSize: "0.875rem" }} onClick={() => navigate("/doctor")}>Today's Roster</button>
                </>
              )}
            </div>
            <div className="text-right" style={{ display: "none", "@media (min-width: 640px)": { display: "block" } }}>
              <div className="font-medium text-sm" style={{ color: "var(--text-primary)" }}>{user.name}</div>
              <div className="text-xs text-muted" style={{ textTransform: "capitalize" }}>{user.role} &bull; {user.clinicName || "Clinic"}</div>
            </div>
            <button className="btn btn-secondary" style={{ padding: "0.5rem 1rem" }} onClick={logout}>
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/></svg>
              Logout
            </button>
          </div>
        </div>
      </nav>

      {/* Page Content */}
      <main className="main-content">
        {children}
      </main>
    </div>
  );
}

export default Layout;
