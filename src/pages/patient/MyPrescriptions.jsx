import { useEffect, useState } from "react";
import API from "../../api/axios";

function MyPrescriptions() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    API.get("/prescriptions/my")
      .then(res => {
        // Sort prescriptions by date (assuming id or createdAt is available and useful for sorting)
        // If there's a date field, use it. Here we just take the data.
        setData(res.data);
      })
      .catch(err => {
        console.error(err);
        setError(err.response?.data?.error || err.response?.data?.message || "Failed to fetch prescriptions");
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="container py-8" style={{ maxWidth: "900px" }}>
      <div className="mb-10 text-center">
        <h1 style={{ marginBottom: "0.5rem", fontSize: "2.5rem", fontWeight: "800" }}>Medical Prescriptions</h1>
        <p className="text-muted" style={{ fontSize: "1.1rem" }}>Your official medication history and clinical instructions</p>
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-20">
          <svg className="animate-spin text-brand-600 mb-4" xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>
          <p className="text-muted font-medium">Loading your records...</p>
        </div>
      ) : error ? (
        <div className="card text-center py-10" style={{ border: "1px solid var(--danger-bg)" }}>
          <div className="text-danger mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
          </div>
          <h3 className="text-danger">Unable to load prescriptions</h3>
          <p className="text-muted max-w-md mx-auto">{error}</p>
          <button className="btn btn-secondary mt-4" onClick={() => window.location.reload()}>Try Again</button>
        </div>
      ) : data.length === 0 ? (
        <div className="card text-center py-20" style={{ border: "1px dashed var(--border-color)" }}>
          <div className="text-muted mb-4" style={{ opacity: 0.5 }}>
            <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14.5 2 14.5 7 20 7"/></svg>
          </div>
          <h3 className="text-muted">No prescriptions found</h3>
          <p className="text-muted">When a doctor prescribes medication, it will appear here.</p>
        </div>
      ) : (
        <div className="flex flex-col gap-8">
          {data.map((p, idx) => (
            <div key={p.id || idx} className="card p-0 overflow-hidden" style={{ border: "1px solid var(--brand-100)", boxShadow: "var(--shadow-md)" }}>
              {/* Rx Header */}
              <div className="px-6 py-4 flex justify-between items-center" style={{ backgroundColor: "var(--brand-50)", borderBottom: "1px solid var(--brand-100)" }}>
                <div className="flex items-center gap-3">
                  <div style={{ background: "white", padding: "6px", borderRadius: "6px", color: "var(--brand-600)" }}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m14 3-4-2.5-4 2.5"/><path d="M10 5.5 14 3l4 2.5"/><path d="M3 14c0 3 2 5 5 5 2.5 0 4.5-1.5 5-4.5"/><path d="M14 14.5c0-3 2-4.5 5-4.5 3 0 5 2 5 5s-2 5-5 5c-2.5 0-4.5-1.5-5-4.5z"/><path d="M8 9v6"/><path d="M5 12h6"/></svg>
                  </div>
                  <div>
                    <span className="text-xs font-bold text-brand-700 uppercase tracking-widest">Prescription Record</span>
                    <div className="text-sm font-semibold text-text-primary">Date: {new Date(p.createdAt || Date.now()).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</div>
                  </div>
                </div>
                <div className="text-right hidden sm:block">
                  <span className="text-xs text-muted block uppercase font-bold">Status</span>
                  <span className="badge badge-success">Active</span>
                </div>
              </div>

              <div className="p-6">
                <div className="mb-6">
                  <div className="flex items-center gap-2 mb-4">
                    <div style={{ width: "4px", height: "16px", backgroundColor: "var(--brand-600)", borderRadius: "2px" }}></div>
                    <span className="text-sm font-bold text-text-primary uppercase tracking-wider">Medications</span>
                  </div>
                  <div className="table-container" style={{ border: "none" }}>
                    <table className="table" style={{ border: "none" }}>
                      <thead>
                        <tr>
                          <th style={{ background: "transparent", borderBottom: "1px solid var(--border-color)", padding: "0.75rem 0", color: "var(--text-tertiary)", fontSize: "0.7rem" }}>Medicine Name</th>
                          <th style={{ background: "transparent", borderBottom: "1px solid var(--border-color)", padding: "0.75rem 0", color: "var(--text-tertiary)", fontSize: "0.7rem" }}>Dosage</th>
                          <th style={{ background: "transparent", borderBottom: "1px solid var(--border-color)", padding: "0.75rem 0", color: "var(--text-tertiary)", fontSize: "0.7rem", textAlign: "right" }}>Duration</th>
                        </tr>
                      </thead>
                      <tbody>
                        {p.medicines?.map((m, mIdx) => (
                          <tr key={mIdx} style={{ borderBottom: "1px solid var(--border-light)" }}>
                            <td style={{ padding: "1rem 0", fontWeight: "600", color: "var(--text-primary)" }}>{m.name}</td>
                            <td style={{ padding: "1rem 0" }}><span style={{ backgroundColor: "var(--brand-50)", color: "var(--brand-700)", padding: "2px 8px", borderRadius: "4px", fontSize: "0.8rem", fontWeight: "600" }}>{m.dosage}</span></td>
                            <td style={{ padding: "1rem 0", textAlign: "right", color: "var(--text-secondary)", fontSize: "0.9rem" }}>{m.duration}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-bg-tertiary border border-border-light">
                  <div className="flex items-center gap-2 mb-2">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--text-secondary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>
                    <span className="text-xs font-bold text-text-secondary uppercase">Doctor's Clinical Notes</span>
                  </div>
                  <p style={{ margin: 0, fontSize: "0.95rem", lineHeight: "1.6", color: "var(--text-secondary)", fontStyle: "italic" }}>
                    "{p.notes || "Follow standard precautions. No specific clinical notes provided."}"
                  </p>
                </div>

                <div className="mt-6 flex justify-between items-center pt-4 border-top" style={{ borderTop: "1px dashed var(--border-color)" }}>
                   <div className="text-xs text-muted">
                     Prescription ID: <span className="font-mono">{p.id?.substring(0, 8).toUpperCase() || 'REF-83921'}</span>
                   </div>
                   <button 
                     className="btn btn-secondary btn-sm" 
                     onClick={() => window.print()}
                     style={{ fontSize: "0.75rem", padding: "0.5rem 1rem" }}
                   >
                     <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: "4px" }}><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>
                     Print Prescription
                   </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
      
      <style dangerouslySetInnerHTML={{ __html: `
        @media print {
          .navbar, .btn, .text-center > p { display: none !important; }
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

export default MyPrescriptions;