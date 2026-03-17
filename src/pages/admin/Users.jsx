import { useEffect, useState } from "react";
import API from "../../api/axios";
import toast from "react-hot-toast";

function Users() {
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  
  // Create User State
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("patient");
  const [phone, setPhone] = useState("");
  const [isCreating, setIsCreating] = useState(false);

  const fetchUsers = () => {
    setIsLoading(true);
    API.get("/admin/users")
      .then(res => {
        setUsers(res.data);
      })
      .catch(() => toast.error("Error fetching users"))
      .finally(() => setIsLoading(false));
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleCreate = async () => {
    if (!name || !email || !password || !role) return toast.error("Please fill all fields");
    setIsCreating(true);

    try {
      await API.post("/admin/users", { name, email, password, role, phone });
      toast.success("User Created Successfully!");
      setName("");
      setEmail("");
      setPassword("");
      setPhone("");
      setRole("patient");
      fetchUsers(); // Refresh list
    } catch(err) {
      console.error(err);
      toast.error(err.response?.data?.error || err.response?.data?.message || "Failed to create user");
    } finally {
      setIsCreating(false);
    }
  };

  return (
    <div className="container py-8">
      <div className="mb-8">
        <h1 style={{ marginBottom: "0.5rem" }}>Clinic Users</h1>
        <p className="text-muted">Manage your clinic's medical staff and patients.</p>
      </div>

      {/* Creation Form */}
      <div className="card mb-8">
        <h2 className="card-title text-base mb-4">Add receptionist, doctor, or patient</h2>
        <p className="text-xs text-muted mb-6">Create a user in your clinic. They will sign in with the email and password you set.</p>
        
        <div className="grid md:grid-cols-2 gap-4">
          <div className="form-group">
            <label className="form-label text-xs">Full Name</label>
            <input className="input-field" placeholder="At least 3 characters" value={name} onChange={(e)=>setName(e.target.value)} />
          </div>
          <div className="form-group">
            <label className="form-label text-xs">Email Address</label>
            <input className="input-field" type="email" placeholder="example@clinic.com" value={email} onChange={(e)=>setEmail(e.target.value)} />
          </div>
          <div className="form-group">
            <label className="form-label text-xs">Password</label>
            <input className="input-field" type="password" placeholder="Min 6 characters" value={password} onChange={(e)=>setPassword(e.target.value)} />
          </div>
          <div className="form-group">
            <label className="form-label text-xs">Account Role</label>
            <select className="input-field" value={role} onChange={(e)=>setRole(e.target.value)}>
              <option value="doctor">Doctor</option>
              <option value="receptionist">Receptionist</option>
              <option value="patient">Patient</option>
            </select>
          </div>
          <div className="form-group">
            <label className="form-label text-xs">Phone (optional)</label>
            <input className="input-field" placeholder="e.g. 555-0199" value={phone} onChange={(e)=>setPhone(e.target.value)} />
          </div>
        </div>
        
        <button className="btn btn-primary mt-4" onClick={handleCreate} disabled={isCreating}>
           {isCreating ? "Adding..." : "Add User"}
        </button>
      </div>

      <div className="card">
        <h3 className="card-title text-base mb-4">Users in this clinic</h3>
        {isLoading ? (
          <p className="text-center text-muted py-8">Loading users...</p>
        ) : users.length === 0 ? (
          <p className="text-center text-muted py-8">No users found.</p>
        ) : (
          <div className="table-container">
            <table className="table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Phone</th>
                  <th>Joined</th>
                </tr>
              </thead>
              <tbody>
                {users.map(u => (
                  <tr key={u.id}>
                    <td className="font-medium" style={{ color: "var(--text-primary)" }}>{u.name}</td>
                    <td className="text-muted">{u.email}</td>
                    <td>
                      <span className={`badge ${
                         u.role === 'admin' ? 'badge-primary' : 
                         u.role === 'doctor' ? 'badge-success' : 
                         u.role === 'receptionist' ? 'badge-warning' : 
                         'badge-outline'
                      }`}>
                        {u.role.charAt(0).toUpperCase() + u.role.slice(1)}
                      </span>
                    </td>
                    <td className="text-muted">{u.phone || "-"}</td>
                    <td className="text-xs text-muted">
                      {u.createdAt ? new Date(u.createdAt).toLocaleDateString() : "-"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default Users;