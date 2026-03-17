import { useEffect, useState } from "react";
import API from "../../api/axios";

function MyReports() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    API.get("/reports/my")
      .then(res => {
        setData(res.data);
      })
      .catch(err => {
        console.error(err);
        setError(err.response?.data?.error || err.response?.data?.message || "Failed to fetch reports");
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="container py-8" style={{ maxWidth: "900px" }}>
      <div className="mb-10 text-center">
        <h1 style={{ marginBottom: "0.5rem", fontSize: "2.5rem", fontWeight: "800" }}>Medical Reports</h1>
        <p className="text-muted" style={{ fontSize: "1.1rem" }}>Your clinical diagnoses and diagnostic recommendations</p>
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-20">
          <svg className="animate-spin text-success mb-4" xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>
          <p className="text-muted font-medium">Retrieving medical reports...</p>
        </div>
      ) : error ? (
        <div className="card text-center py-10" style={{ border: "1px solid var(--danger-bg)" }}>
          <div className="text-danger mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
          </div>
          <h3 className="text-danger">Unable to load reports</h3>
          <p className="text-muted max-w-md mx-auto">{error}</p>
          <button className="btn btn-secondary mt-4" onClick={() => window.location.reload()}>Try Again</button>
        </div>
      ) : data.length === 0 ? (
        <div className="card text-center py-20" style={{ border: "1px dashed var(--border-color)" }}>
          <div className="text-muted mb-4" style={{ opacity: 0.5 }}>
            <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><line x1="16" x2="8" y1="13" y2="13"/><line x1="16" x2="8" y1="17" y2="17"/><line x1="10" x2="8" y1="9" y2="9"/></svg>
          </div>
          <h3 className="text-muted">No reports found</h3>
          <p className="text-muted">Once a doctor files a report, it will be available here for your review.</p>
        </div>
      ) : (
        <div className="flex flex-col gap-8">
          {data.map((r, idx) => (
            <div key={r.id || idx} className="card p-0 overflow-hidden" style={{ border: "1px solid var(--success-bg)", boxShadow: "var(--shadow-md)" }}>
              {/* Report Header */}
              <div className="px-6 py-4 flex justify-between items-center" style={{ backgroundColor: "var(--success-bg)", borderBottom: "1px solid var(--success-bg)", opacity: 0.9 }}>
                <div className="flex items-center gap-3">
                  <div style={{ background: "white", padding: "6px", borderRadius: "6px", color: "var(--success)" }}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><line x1="16" x2="8" y1="13" y2="13"/><line x1="16" x2="8" y1="17" y2="17"/><line x1="10" x2="8" y1="9" y2="9"/></svg>
                  </div>
                  <div>
                    <span className="text-xs font-bold text-success uppercase tracking-widest" style={{ color: "#065f46" }}>Diagnosis Report</span>
                    <div className="text-sm font-semibold text-text-primary">Record Date: {new Date(r.createdAt || Date.now()).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</div>
                  </div>
                </div>
                <div className="text-right hidden sm:block">
                  <span className="text-xs text-muted block uppercase font-bold">Category</span>
                  <span className="badge badge-success" style={{ backgroundColor: "white", color: "var(--success)" }}>Medical Record</span>
                </div>
              </div>

              <div className="p-6">
                <div className="grid md:grid-cols-2 gap-8 mb-8">
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <div style={{ width: "4px", height: "14px", backgroundColor: "var(--success)", borderRadius: "2px" }}></div>
                      <span className="text-xs font-bold text-text-secondary uppercase tracking-wider">Primary Diagnosis</span>
                    </div>
                    <div className="p-4 rounded-lg bg-bg-primary border border-border-light">
                      <p className="font-bold text-lg text-text-primary" style={{ margin: 0 }}>{r.diagnosis}</p>
                    </div>
                  </div>
                  
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <div style={{ width: "4px", height: "14px", backgroundColor: "var(--warning)", borderRadius: "2px" }}></div>
                      <span className="text-xs font-bold text-text-secondary uppercase tracking-wider">Recommended Tests</span>
                    </div>
                    <div className="p-4 rounded-lg bg-bg-primary border border-border-light">
                      <p className="text-text-primary font-medium" style={{ margin: 0 }}>{r.testRecommended || "No additional tests recommended."}</p>
                    </div>
                  </div>
                </div>

                <div className="p-5 rounded-xl bg-bg-tertiary border border-border-light">
                  <div className="flex items-center gap-2 mb-3">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--text-secondary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>
                    <span className="text-xs font-bold text-text-secondary uppercase">Clinical Observations & Remarks</span>
                  </div>
                  <p style={{ margin: 0, fontSize: "1rem", lineHeight: "1.7", color: "var(--text-secondary)" }}>
                    {r.remarks || "No additional clinical remarks provided for this diagnosis."}
                  </p>
                </div>

                <div className="mt-8 flex justify-between items-center pt-5 border-top" style={{ borderTop: "1px dashed var(--border-color)" }}>
                   <div className="text-xs text-muted flex items-center gap-2">
                     <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                     Report Authenticated: <span className="font-mono text-success font-bold">{r.id?.substring(0, 10).toUpperCase() || 'TRK-99210-B'}</span>
                   </div>
                   <button 
                     className="btn btn-secondary btn-sm" 
                     onClick={() => window.print()}
                     style={{ fontSize: "0.75rem", padding: "0.5rem 1rem", border: "1px solid var(--border-color)" }}
                   >
                     <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: "4px" }}><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>
                     Export to PDF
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
      `}} />
    </div>
  );
}

export default MyReports;