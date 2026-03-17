import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

function Navbar() {

  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  if (!user) return null;

  return (
    <div style={{
      display: "flex",
      justifyContent: "space-between",
      background: "#1976d2",
      color: "white",
      padding: "10px"
    }}>

      {/* Left */}
      <div>
        <b>Clinic CMS</b>
      </div>

      {/* Middle - Role Based Menu */}
      <div>

        <button onClick={()=>navigate("/dashboard")}>Dashboard</button>

        {user.role === "patient" && (
          <>
            <button onClick={()=>navigate("/book")}>Book</button>
            <button onClick={()=>navigate("/appointments")}>Appointments</button>
            <button onClick={()=>navigate("/prescriptions")}>Prescriptions</button>
            <button onClick={()=>navigate("/reports")}>Reports</button>
          </>
        )}

        {user.role === "receptionist" && (
          <button onClick={()=>navigate("/queue")}>Queue</button>
        )}

        {user.role === "doctor" && (
          <button onClick={()=>navigate("/doctor")}>Patients</button>
        )}

        {user.role === "admin" && (
          <>
            <button onClick={()=>navigate("/admin/clinic")}>Clinic</button>
            <button onClick={()=>navigate("/admin/users")}>Users</button>
            <button onClick={()=>navigate("/admin/create")}>Create</button>
          </>
        )}

      </div>

      {/* Right */}
      <div>

        <span>{user.name} ({user.role})</span>

        <button onClick={()=>{
          logout();
          navigate("/");
        }}>
          Logout
        </button>

      </div>

    </div>
  );
}

export default Navbar;