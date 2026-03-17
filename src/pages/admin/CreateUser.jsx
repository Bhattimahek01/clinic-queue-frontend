import { useState } from "react";
import API from "../../api/axios";
import toast from "react-hot-toast";

function CreateUser() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const create = async () => {
    if (!name || !email || !password || !role) return toast.error("Please fill all fields");
    setIsLoading(true);

    try {
      await API.post("/admin/users", {
        name,
        email,
        password,
        role
      });
      toast.success("User Created Successfully!");
      setName("");
      setEmail("");
      setPassword("");
      setRole("");
    } catch {
      toast.error("Failed to create user");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container py-8">
      <div className="mb-8">
        <h1 style={{ marginBottom: "0.5rem" }}>Create New User</h1>
        <p className="text-muted">Provision a new account for your clinic operations.</p>
      </div>

      <div className="card" style={{ maxWidth: "500px" }}>
        <div className="form-group">
          <label className="form-label">Full Name</label>
          <input 
            className="input-field"
            placeholder="e.g. Dr. John Doe" 
            value={name}
            onChange={(e)=>setName(e.target.value)} 
          />
        </div>

        <div className="form-group">
          <label className="form-label">Email Address</label>
          <input 
            type="email"
            className="input-field"
            placeholder="e.g. john.doe@clinic.com" 
            value={email}
            onChange={(e)=>setEmail(e.target.value)} 
          />
        </div>

        <div className="form-group">
          <label className="form-label">Temporary Password</label>
          <input 
            type="password"
            className="input-field"
            placeholder="••••••••" 
            value={password}
            onChange={(e)=>setPassword(e.target.value)} 
          />
        </div>

        <div className="form-group mb-8">
          <label className="form-label">Account Role</label>
          <select className="input-field" value={role} onChange={(e)=>setRole(e.target.value)}>
            <option value="" disabled>Select Role...</option>
            <option value="doctor">Doctor</option>
            <option value="receptionist">Receptionist</option>
            <option value="patient">Patient</option>
          </select>
        </div>

        <button className="btn btn-primary btn-full" onClick={create} disabled={isLoading}>
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="19" x2="19" y1="8" y2="14"/><line x1="22" x2="16" y1="11" y2="11"/></svg>
          {isLoading ? "Creating..." : "Create User Account"}
        </button>
      </div>
    </div>
  );
}

export default CreateUser;