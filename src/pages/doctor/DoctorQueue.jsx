import { useEffect, useState } from "react";
import API from "../../api/axios";
import AddPrescription from "./AddPrescription";
import AddReport from "./AddReport";

function DoctorQueue() {
  const [data, setData] = useState([]);
  const [activeTab, setActiveTab] = useState({}); // track which forms are open { appointmentId: 'prescription' | 'report' }
  const [submitted, setSubmitted] = useState({}); // track submitted records { appointmentId: { prescription: bool, report: bool } }
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchQueue = () => {
    setLoading(true);
    setError(null);
    API.get("/doctor/queue")
      .then(res => setData(res.data))
      .catch(err => {
        console.error(err);
        setError(err.response?.data?.error || err.response?.data?.message || "Failed to load today's roster.");
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    // Component mounts with loading=true by default, so we can just fetch without setting state synchronously
    API.get("/doctor/queue")
      .then(res => setData(res.data))
      .catch(err => {
        console.error(err);
        setError(err.response?.data?.error || err.response?.data?.message || "Failed to load today's roster.");
      })
      .finally(() => setLoading(false));
  }, []);

  const toggleTab = (appId, tab) => {
    setActiveTab(prev => ({
      ...prev,
      [appId]: prev[appId] === tab ? null : tab
    }));
  };

  const handleRecordSuccess = (appId, type) => {
    setSubmitted(prev => ({
      ...prev,
      [appId]: { ...prev[appId], [type]: true }
    }));
    setActiveTab(prev => ({ ...prev, [appId]: null }));
  };

  return (
    <div className="container py-8">
      <div className="mb-8 flex justify-between items-end">
        <div>
          <h1 style={{ marginBottom: "0.5rem" }}>Today's Roster</h1>
          <p className="text-muted">Review today's patients and update their medical records.</p>
        </div>
        <button className="btn btn-outline btn-sm" onClick={fetchQueue} disabled={loading}>
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={loading ? "animate-spin" : ""}><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M3 21v-5h5"/></svg>
          Refresh
        </button>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {loading ? (
          <p className="text-muted col-span-2 text-center py-12">Loading roster records...</p>
        ) : error ? (
          <div className="col-span-2 text-center py-12">
            <p className="text-danger mb-4">{error}</p>
            <button className="btn btn-primary" onClick={fetchQueue}>Try Again</button>
          </div>
        ) : data.length === 0 ? (
          <p className="text-muted col-span-2 text-center py-12">No patients in the queue for today.</p>
        ) : (
          data.map(p => (
            <div key={p.id} className="card" style={{ borderTop: "4px solid var(--brand-500)" }}>
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="font-semibold text-lg">{p.patientName}</h3>
                  <p className="text-sm text-muted mt-1">Token #{p.tokenNumber}</p>
                </div>
                <div className={`badge ${p.status === 'in-progress' ? 'badge-primary' : p.status === 'done' ? 'badge-success' : (p.status === 'waiting' || p.status === 'queued') ? 'badge-warning' : 'badge-danger'}`}>
                  {p.status ? p.status.replace('-', ' ') : 'waiting'}
                </div>
              </div>
              
              <div className="flex gap-2 mt-6">
                <button 
                  className={`btn ${activeTab[p.appointmentId] === 'prescription' ? 'btn-primary' : 'btn-outline'} flex-1 text-sm py-2`} 
                  onClick={() => toggleTab(p.appointmentId, 'prescription')}
                  disabled={submitted[p.appointmentId]?.prescription}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10 5.5 14 3l4 2.5"/><path d="m14 3-4-2.5-4 2.5"/><path d="M3 14c0 3 2 5 5 5 2.5 0 4.5-1.5 5-4.5"/><path d="M14 14.5c0-3 2-4.5 5-4.5 3 0 5 2 5 5s-2 5-5 5c-2.5 0-4.5-1.5-5-4.5z"/><path d="M8 9v6"/><path d="M5 12h6"/></svg>
                  {submitted[p.appointmentId]?.prescription ? "Prescribed ✓" : "Prescribe"}
                </button>
                <button 
                  className={`btn ${activeTab[p.appointmentId] === 'report' ? 'btn-primary' : 'btn-outline'} flex-1 text-sm py-2`}
                  onClick={() => toggleTab(p.appointmentId, 'report')}
                  disabled={submitted[p.appointmentId]?.report}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><line x1="16" x2="8" y1="13" y2="13"/><line x1="16" x2="8" y1="17" y2="17"/><line x1="10" x2="8" y1="9" y2="9"/></svg>
                  {submitted[p.appointmentId]?.report ? "Reported ✓" : "Report"}
                </button>
              </div>

              {activeTab[p.appointmentId] === 'prescription' && (
                <AddPrescription appointmentId={p.appointmentId} onSuccess={() => handleRecordSuccess(p.appointmentId, 'prescription')} />
              )}
              {activeTab[p.appointmentId] === 'report' && (
                <AddReport appointmentId={p.appointmentId} onSuccess={() => handleRecordSuccess(p.appointmentId, 'report')} />
              )}

            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default DoctorQueue;