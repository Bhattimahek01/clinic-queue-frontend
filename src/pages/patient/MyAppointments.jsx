import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../../api/axios";

function MyAppointments() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    API.get("/appointments/my")
      .then(res => {
        // Sort by date descending
        const sorted = (res.data || []).sort((a, b) => new Date(b.appointmentDate) - new Date(a.appointmentDate));
        setData(sorted);
      })
      .catch(err => {
        console.error(err);
        setError(err.response?.data?.error || err.response?.data?.message || "Failed to fetch appointments");
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="container py-8" style={{ maxWidth: "1000px" }}>
      <div className="mb-10 flex flex-col md:flex-row justify-between items-center gap-4">
        <div>
          <h1 style={{ marginBottom: "0.5rem", fontSize: "2.5rem", fontWeight: "800" }}>My Appointments</h1>
          <p className="text-muted" style={{ fontSize: "1.1rem" }}>Track your medical visits and follow-up activities.</p>
        </div>
        <Link to="/book" className="btn btn-primary">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: "8px" }}><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/><path d="M12 18H8"/><path d="M16 14H8"/></svg>
          Book New Visit
        </Link>
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-20">
          <svg className="animate-spin text-brand-600 mb-4" xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>
          <p className="text-muted font-medium">Fetching your medical history...</p>
        </div>
      ) : error ? (
        <div className="card text-center py-10" style={{ border: "1px solid var(--danger-bg)" }}>
          <p className="text-danger mb-4">{error}</p>
          <button className="btn btn-secondary" onClick={() => window.location.reload()}>Retry Request</button>
        </div>
      ) : data.length === 0 ? (
        <div className="card text-center py-20" style={{ border: "1px dashed var(--border-color)" }}>
          <div className="text-muted mb-4" style={{ opacity: 0.5 }}>
            <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><path d="M3 10h18"/><path d="M8 14h.01"/><path d="M12 14h.01"/><path d="M16 14h.01"/><path d="M8 18h.01"/><path d="M12 18h.01"/><path d="M16 18h.01"/></svg>
          </div>
          <h3 className="text-muted">No appointments found</h3>
          <p className="text-muted mb-6">You haven't scheduled any visits yet. Start by booking your first appointment.</p>
          <Link to="/book" className="btn btn-primary">Book Appointment Now</Link>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {data.map(a => (
            <div key={a.id} className="card p-0 overflow-hidden transition-all hover:shadow-md" style={{ border: "1px solid var(--border-light)" }}>
              <div className="flex flex-col sm:flex-row">
                <div className="p-6 flex-1 flex items-center gap-6">
                  <div className="hidden sm:flex flex-col items-center justify-center p-4 rounded-xl" style={{ backgroundColor: "var(--brand-50)", minWidth: "90px" }}>
                    <span className="text-xs font-bold text-brand-600 uppercase">{new Date(a.appointmentDate).toLocaleDateString('en-US', { month: 'short' })}</span>
                    <span className="text-2xl font-black text-brand-700">{new Date(a.appointmentDate).getDate()}</span>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                        <span className={`badge ${
                          a.queueEntry?.status === 'done' ? 'badge-success' : 
                          a.queueEntry?.status === 'waiting' || a.queueEntry?.status === 'queued' ? 'badge-warning' : 
                          'badge-primary'
                        }`} style={{ fontSize: "0.6rem" }}>
                          {a.queueEntry?.status || a.status || 'Scheduled'}
                        </span>
                        <span className="text-xs text-muted font-mono">ID: {a.id.substring(0, 8).toUpperCase()}</span>
                    </div>
                    <h3 className="text-lg font-bold text-text-primary" style={{ margin: 0 }}>Clinical Visit - {a.timeSlot}</h3>
                    <div className="text-sm text-muted mt-1 flex items-center gap-4">
                      <span className="flex items-center gap-1">
                        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                        {a.timeSlot}
                      </span>
                      {a.queueEntry?.tokenNumber && (
                        <span className="flex items-center gap-1 font-bold text-brand-600">
                           <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 12V8H6a2 2 0 0 1-2-2c0-1.1.9-2 2-2h12v4"/><path d="M4 6v12c0 1.1.9 2 2 2h14v-4"/><path d="M18 12a2 2 0 0 0-2 2c0 1.1.9 2 2 2h4v-4h-4Z"/></svg>
                           Token #{a.queueEntry.tokenNumber}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                <div className="p-6 bg-bg-tertiary border-t sm:border-t-0 sm:border-l border-border-light flex items-center justify-center sm:min-w-[200px]">
                  <Link to={`/appointments/${a.id}`} className="btn btn-outline btn-full text-sm">
                    View Details
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
      
      <style dangerouslySetInnerHTML={{ __html: `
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

export default MyAppointments;