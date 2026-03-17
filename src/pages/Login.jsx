import { useState, useContext, useEffect } from "react";
import API from "../api/axios";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

function Login() {
  const [email, setEmail] = useState("enrollment@darshan.ac.in");
  const [password, setPassword] = useState("password123");
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  const [systemStatus, setSystemStatus] = useState("checking");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const checkHealth = async () => {
      try {
        await API.get("/health");
        setSystemStatus("online");
      } catch (err) {
        console.error("Health check failed:", err);
        setSystemStatus("offline");
      }
    };
    checkHealth();
    // Regular interval for status check
    const interval = setInterval(checkHealth, 30000);
    return () => clearInterval(interval);
  }, []);

  const handleLogin = async (e) => {
    if (e) e.preventDefault();
    if (!email || !password) return toast.error("Credentials required");
    
    setLoading(true);
    try {
      const res = await API.post("/auth/login", { email, password });
      login(res.data);
      toast.success("Authentication successful");
      navigate("/dashboard");
    } catch (err) {
      console.error("Login failed:", err);
      const message = err.response?.data?.error || err.response?.data?.message || "Invalid clinical credentials";
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-layout" style={{ 
      justifyContent: "center", 
      alignItems: "center", 
      minHeight: "100vh", 
      background: "radial-gradient(circle at top right, var(--brand-50), transparent), radial-gradient(circle at bottom left, var(--brand-50), transparent), var(--bg-tertiary)" 
    }}>
      <div className="card p-10" style={{ 
        width: "100%", 
        maxWidth: "440px", 
        boxShadow: "var(--shadow-xl)", 
        border: "1px solid var(--brand-100)",
        borderRadius: "var(--radius-2xl)"
      }}>
        <div className="text-center mb-10">
          <div style={{ 
            display: "inline-flex", 
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: "var(--brand-600)", 
            color: "white", 
            width: "64px",
            height: "64px",
            borderRadius: "20px", 
            marginBottom: "1.5rem",
            boxShadow: "0 10px 15px -3px rgba(13, 148, 136, 0.3)"
          }}>
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>
              <polyline points="12 11 9 14 12 17"/>
            </svg>
          </div>
          <h1 style={{ fontSize: "1.875rem", fontWeight: "800", color: "var(--text-primary)", marginBottom: "0.5rem" }}>Clinic Access</h1>
          <p className="text-muted" style={{ fontWeight: "500" }}>Sign in to manage patient queues and records</p>
        </div>

        <form onSubmit={handleLogin}>
          <div className="form-group mb-5">
            <label className="form-label text-xs font-bold uppercase tracking-wider" htmlFor="email">Email Identity</label>
            <div className="relative">
              <input 
                id="email"
                className="input-field"
                type="email"
                value={email} 
                autoComplete="email"
                style={{ paddingLeft: "3rem" }}
                onChange={(e)=>setEmail(e.target.value)} 
                placeholder="doctor@clinic.com"
              />
              <div style={{ position: "absolute", left: "1rem", top: "50%", transform: "translateY(-50%)", color: "var(--brand-600)", opacity: 0.5 }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
              </div>
            </div>
          </div>

          <div className="form-group mb-8">
            <label className="form-label text-xs font-bold uppercase tracking-wider" htmlFor="password">Access Key</label>
            <div className="relative">
              <input 
                id="password"
                className="input-field"
                type="password" 
                value={password} 
                autoComplete="current-password"
                style={{ paddingLeft: "3rem" }}
                onChange={(e)=>setPassword(e.target.value)} 
                placeholder="••••••••"
              />
              <div style={{ position: "absolute", left: "1rem", top: "50%", transform: "translateY(-50%)", color: "var(--brand-600)", opacity: 0.5 }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
              </div>
            </div>
          </div>

          <button className="btn btn-primary btn-full py-4 text-base font-bold" type="submit" disabled={loading} style={{ borderRadius: "var(--radius-lg)" }}>
            {loading ? (
              <span className="flex items-center gap-2">
                <svg className="animate-spin" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>
                Authenticating...
              </span>
            ) : "Establish Session"}
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-border-light flex items-center justify-center gap-3">
          <div className={`status-dot ${systemStatus === "online" ? "bg-success" : systemStatus === "checking" ? "bg-warning" : "bg-danger"}`} 
               style={{ 
                 width: "10px", 
                 height: "10px", 
                 borderRadius: "50%",
                 boxShadow: systemStatus === "online" ? "0 0 8px var(--success)" : "none"
               }}></div>
          <span className="text-xs font-bold uppercase tracking-widest text-muted" style={{ fontSize: "0.65rem" }}>
            Registry Status: <span style={{ color: systemStatus === "online" ? "var(--success)" : "inherit" }}>{systemStatus}</span>
          </span>
        </div>
      </div>
      
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin {
          animation: spin 1s linear infinite;
        }
        .bg-success { background-color: var(--success); }
        .bg-warning { background-color: var(--warning); }
        .bg-danger { background-color: var(--danger); }
      `}} />
    </div>
  );
}

export default Login;