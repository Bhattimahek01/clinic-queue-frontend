import { useEffect, useState } from "react";
import API from "../../api/axios";

function ClinicInfo() {
  const [clinic, setClinic] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    API.get("/admin/clinic")
      .then(res => setClinic(res.data))
      .catch(err => {
        console.error("Error fetching clinic info:", err);
        setError(err.response?.data?.error || err.response?.data?.message || "Could not load clinic information.");
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="container py-8 text-center"><p className="text-muted">Loading clinic info...</p></div>;
  if (error) return <div className="container py-8"><p className="text-danger">{error}</p></div>;
  if (!clinic) return <div className="container py-8"><p className="text-muted">No clinic information available.</p></div>;

  return (
    <div className="container py-8">
      <div className="mb-8">
         <h1 style={{ marginBottom: "0.5rem" }}>Clinic Information</h1>
         <p className="text-muted">View details about the clinic.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="card text-center p-6" style={{ borderBottom: "4px solid var(--brand-500)" }}>
          <div className="text-xs text-muted font-bold uppercase mb-1">Total Users</div>
          <div className="text-3xl font-bold text-text-primary">{clinic.userCount || 0}</div>
        </div>
        <div className="card text-center p-6" style={{ borderBottom: "4px solid var(--success)" }}>
          <div className="text-xs text-muted font-bold uppercase mb-1">Appointments</div>
          <div className="text-3xl font-bold text-text-primary">{clinic.appointmentCount || 0}</div>
        </div>
        <div className="card text-center p-6" style={{ borderBottom: "4px solid var(--warning)" }}>
          <div className="text-xs text-muted font-bold uppercase mb-1">Queue Size</div>
          <div className="text-3xl font-bold text-text-primary">{clinic.queueCount || 0}</div>
        </div>
      </div>

      <div className="card max-w-2xl">
         <h3 className="card-title text-base mb-6">Clinic Details</h3>
         <div className="flex flex-col gap-5">
            <div className="grid grid-cols-2 gap-4">
              <div>
                 <span className="font-semibold text-xs text-muted uppercase">Clinic Name</span>
                 <p className="mt-1 font-medium">{clinic.name}</p>
              </div>
              <div>
                 <span className="font-semibold text-xs text-muted uppercase">Clinic Code</span>
                 <p className="mt-1 font-mono font-bold text-brand-600">{clinic.clinicCode || "N/A"}</p>
              </div>
            </div>
            
            {clinic.address && (
              <div>
                 <span className="font-semibold text-xs text-muted uppercase">Address</span>
                 <p className="mt-1">{clinic.address}</p>
              </div>
            )}
            
            <div className="grid grid-cols-2 gap-4">
               {clinic.contactEmail && (
                <div>
                   <span className="font-semibold text-xs text-muted uppercase">Contact Email</span>
                   <p className="mt-1">{clinic.contactEmail}</p>
                </div>
              )}
               {clinic.contactPhone && (
                <div>
                   <span className="font-semibold text-xs text-muted uppercase">Contact Phone</span>
                   <p className="mt-1">{clinic.contactPhone}</p>
                </div>
              )}
            </div>
         </div>
      </div>
    </div>
  );
}

export default ClinicInfo;