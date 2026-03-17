import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../../api/axios";

function AppointmentDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [appointment, setAppointment] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        const res = await API.get(`/appointments/${id}`);
        setAppointment(res.data);
      } catch (err) {
        console.error("Failed to fetch appointment details:", err);
        setError(err.response?.data?.error || err.response?.data?.message || "Could not load appointment details.");
      } finally {
        setLoading(false);
      }
    };
    fetchDetails();
  }, [id]);

  if (loading) return (
    <div className="container py-20 text-center">
      <svg className="animate-spin text-brand-600 mb-4 mx-auto" xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>
      <p className="text-muted font-medium">Loading medical records...</p>
    </div>
  );

  if (error) return (
    <div className="container py-20 text-center">
      <div className="card max-w-md mx-auto py-10" style={{ border: "1px solid var(--danger-bg)" }}>
        <p className="text-danger mb-4">{error}</p>
        <button className="btn btn-secondary" onClick={() => navigate("/appointments")}>Back to Appointments List</button>
      </div>
    </div>
  );

  if (!appointment) return (
    <div className="container py-20 text-center">
        <p className="text-muted">Appointment record not found.</p>
        <button className="btn btn-secondary mt-4" onClick={() => navigate("/appointments")}>Return to History</button>
    </div>
  );

  return (
    <div className="container py-8" style={{ maxWidth: "900px" }}>
      <div className="mb-8 flex flex-col sm:flex-row justify-between items-start gap-4">
        <div>
          <button className="btn btn-secondary btn-sm flex items-center gap-2 mb-4" onClick={() => navigate("/appointments")}>
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
            Back to Registry
          </button>
          <h1 style={{ margin: 0, fontSize: "2.5rem", fontWeight: "800" }}>Visit Details</h1>
          <p className="text-muted">Comprehensive record of your clinical appointment.</p>
        </div>
        <div className="flex gap-2">
            <button className="btn btn-outline btn-sm" onClick={() => window.print()}>
               <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: "6px" }}><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>
               Print Record
            </button>
        </div>
      </div>

      <div className="flex flex-col gap-8">
        {/* Appointment Overview */}
        <div className="card p-0 overflow-hidden" style={{ border: "1px solid var(--brand-100)" }}>
          <div className="px-6 py-4 flex justify-between items-center" style={{ backgroundColor: "var(--brand-50)", borderBottom: "1px solid var(--brand-100)" }}>
             <div className="flex items-center gap-3">
                <div style={{ background: "white", padding: "8px", borderRadius: "8px", color: "var(--brand-600)" }}>
                   <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><path d="M3 10h18"/></svg>
                </div>
                <h3 className="text-sm font-bold uppercase tracking-wider" style={{ margin: 0 }}>Clinical Metadata</h3>
             </div>
             <div className={`badge ${appointment.queueEntry?.status === 'done' ? 'badge-success' : 'badge-warning'}`}>
                {appointment.queueEntry?.status || appointment.status || 'Active'}
             </div>
          </div>
          <div className="p-6 grid sm:grid-cols-2 gap-6">
             <div className="flex flex-col">
                <span className="text-xs text-muted uppercase font-bold mb-1">Schedule Date</span>
                <span className="text-lg font-semibold text-text-primary">{new Date(appointment.appointmentDate).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
             </div>
             <div className="flex flex-col">
                <span className="text-xs text-muted uppercase font-bold mb-1">Assigned Time Slot</span>
                <span className="text-lg font-semibold text-text-primary">{appointment.timeSlot}</span>
             </div>
             <div className="flex flex-col">
                <span className="text-xs text-muted uppercase font-bold mb-1">Queue Placement</span>
                <span className="text-lg font-bold text-brand-600">Token #{appointment.queueEntry?.tokenNumber || "N/A"}</span>
             </div>
             <div className="flex flex-col">
                <span className="text-xs text-muted uppercase font-bold mb-1">Record Index</span>
                <span className="text-sm font-mono text-text-secondary">{appointment.id.toUpperCase()}</span>
             </div>
          </div>
        </div>

        {/* Prescription Section */}
        <div className="card p-0 overflow-hidden" style={{ border: "1px solid var(--brand-100)" }}>
          <div className="px-6 py-4 flex items-center gap-3" style={{ borderBottom: "1px solid var(--border-light)" }}>
             <div style={{ color: "var(--brand-600)" }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m14 3-4-2.5-4 2.5"/><path d="M10 5.5 14 3l4 2.5"/><path d="M3 14c0 3 2 5 5 5 2.5 0 4.5-1.5 5-4.5"/><path d="M14 14.5c0-3 2-4.5 5-4.5 3 0 5 2 5 5s-2 5-5 5c-2.5 0-4.5-1.5-5-4.5z"/><path d="M8 9v6"/><path d="M5 12h6"/></svg>
             </div>
             <h3 className="text-sm font-bold uppercase tracking-wider" style={{ margin: 0 }}>Prescribed Medications</h3>
          </div>
          <div className="p-6">
            {appointment.prescription ? (
               <div>
                  <div className="table-container mb-6" style={{ border: "none" }}>
                    <table className="table" style={{ border: "none" }}>
                      <thead>
                        <tr>
                          <th style={{ background: "transparent", borderBottom: "1px solid var(--border-color)", padding: "0.5rem 0", color: "var(--text-tertiary)", fontSize: "0.7rem" }}>Medication</th>
                          <th style={{ background: "transparent", borderBottom: "1px solid var(--border-color)", padding: "0.5rem 0", color: "var(--text-tertiary)", fontSize: "0.7rem" }}>Instruction</th>
                          <th style={{ background: "transparent", borderBottom: "1px solid var(--border-color)", padding: "0.5rem 0", color: "var(--text-tertiary)", fontSize: "0.7rem", textAlign: "right" }}>Duration</th>
                        </tr>
                      </thead>
                      <tbody>
                        {appointment.prescription.medicines?.map((m, idx) => (
                          <tr key={idx} style={{ borderBottom: "1px solid var(--border-light)" }}>
                            <td style={{ padding: "1rem 0", fontWeight: "600", color: "var(--text-primary)" }}>{m.name}</td>
                            <td style={{ padding: "1rem 0" }}><span style={{ backgroundColor: "var(--brand-50)", color: "var(--brand-700)", padding: "2px 8px", borderRadius: "4px", fontSize: "0.8rem", fontWeight: "600" }}>{m.dosage}</span></td>
                            <td style={{ padding: "1rem 0", textAlign: "right", color: "var(--text-secondary)", fontSize: "0.9rem" }}>{m.duration}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <div className="p-4 rounded-xl bg-bg-tertiary border border-border-light">
                     <span className="text-xs text-muted uppercase font-bold block mb-2">Doctor's Clinical Notes</span>
                     <p className="whitespace-pre-wrap text-sm italic leading-relaxed" style={{ margin: 0 }}>"{appointment.prescription.notes}"</p>
                  </div>
               </div>
            ) : (
                <div className="text-center py-10 opacity-60">
                    <p className="text-muted italic">Medical prescriptions have not been filed yet.</p>
                </div>
            )}
          </div>
        </div>

        {/* Report Section */}
        <div className="card p-0 overflow-hidden" style={{ border: "1px solid var(--success-bg)" }}>
          <div className="px-6 py-4 flex items-center gap-3" style={{ borderBottom: "1px solid var(--success-bg)", backgroundColor: "var(--success-bg)", opacity: 0.8 }}>
             <div style={{ color: "var(--success)" }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><line x1="16" x2="8" y1="13" y2="13"/><line x1="16" x2="8" y1="17" y2="17"/><line x1="10" x2="8" y1="9" y2="9"/></svg>
             </div>
             <h3 className="text-sm font-bold uppercase tracking-wider" style={{ margin: 0, color: "#065f46" }}>Medical Diagnosis Report</h3>
          </div>
          <div className="p-6">
            {appointment.report ? (
               <div>
                  <div className="grid md:grid-cols-2 gap-8 mb-8">
                     <div>
                        <span className="text-xs text-muted uppercase font-bold block mb-2">Primary Diagnosis</span>
                        <div className="p-4 rounded-lg bg-bg-primary border border-border-light">
                           <p className="font-bold text-lg text-text-primary" style={{ margin: 0 }}>{appointment.report.diagnosis}</p>
                        </div>
                     </div>
                     <div>
                        <span className="text-xs text-muted uppercase font-bold block mb-2">Recommended Tests</span>
                        <div className="p-4 rounded-lg bg-bg-primary border border-border-light">
                           <p className="text-text-primary font-medium" style={{ margin: 0 }}>{appointment.report.testRecommended || "None recommended."}</p>
                        </div>
                     </div>
                  </div>
                  <div className="p-5 rounded-xl bg-bg-tertiary border border-border-light">
                     <span className="text-xs text-muted uppercase font-bold block mb-2">Clinical Observations</span>
                     <p className="whitespace-pre-wrap text-sm leading-relaxed" style={{ margin: 0 }}>{appointment.report.remarks || "No additional clinical findings."}</p>
                  </div>
               </div>
            ) : (
                <div className="text-center py-10 opacity-60">
                    <p className="text-muted italic">Medical diagnosis report is pending completion.</p>
                </div>
            )}
          </div>
        </div>
      </div>
      
      <style dangerouslySetInnerHTML={{ __html: `
        @media print {
          .navbar, .btn, .text-center > p, button { display: none !important; }
          .container { max-width: 100% !important; padding: 0 !important; }
          .card { border: 1px solid #eee !important; box-shadow: none !important; margin-bottom: 2rem !important; page-break-inside: avoid; }
          body { background: white !important; }
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin {
          animation: spin 1s linear infinite;
        }
      `}} />
    </div>
  );
}

export default AppointmentDetails;
