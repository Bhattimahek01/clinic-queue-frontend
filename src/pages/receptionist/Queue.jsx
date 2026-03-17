import { useEffect, useState } from "react";
import API from "../../api/axios";
import toast from "react-hot-toast";

function Queue() {

  const [data, setData] = useState([]);
  const [queueDate, setQueueDate] = useState(new Date().toISOString().split("T")[0]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Avoid synchronous setState in effect body to prevent cascading renders
    API.get(`/queue?date=${queueDate}`)
      .then(res => setData(res.data))
      .catch(err => {
        console.error(err);
        setError(err.response?.data?.error || err.response?.data?.message || "Failed to fetch queue data.");
      })
      .finally(() => setLoading(false));
  }, [queueDate]);

  const updateStatus = async (id, newStatus) => {
    try {
      await API.patch(`/queue/${id}`, {
        status: newStatus
      });
      toast.success("Status Updated!");
      // Refresh the queue list locally to show change
      setData(prev => prev.map(q => q.id === id ? { ...q, status: newStatus } : q));
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.error || err.response?.data?.message || "Failed to update status");
    }
  };

  return (
    <div className="container py-8">
      <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 style={{ marginBottom: "0.5rem" }}>Live Queue Management</h1>
          <p className="text-muted">Monitor and update the status of waiting patients.</p>
        </div>
        <div className="form-group mb-0" style={{ minWidth: "200px" }}>
          <label className="form-label text-xs">View Queue For Date</label>
          <input 
            type="date" 
            className="input-field" 
            value={queueDate} 
            onChange={(e) => setQueueDate(e.target.value)} 
          />
        </div>
      </div>

      <div className="card">
        {loading ? (
          <p className="text-muted text-center py-8">Loading queue records...</p>
        ) : error ? (
          <p className="text-danger text-center py-8">{error}</p>
        ) : data.length === 0 ? (
          <p className="text-muted text-center py-8">No patients currently in the queue for this date.</p>
        ) : (
          <div className="table-container">
            <table className="table">
              <thead>
                <tr>
                  <th>Token No.</th>
                  <th>Patient Details</th>
                  <th>Current Status</th>
                  <th className="text-right">Action</th>
                </tr>
              </thead>
              <tbody>
                {data.map(q => (
                  <tr key={q.id}>
                    <td className="font-semibold" style={{ fontSize: "1.25rem", color: "var(--brand-600)" }}>
                      #{q.tokenNumber}
                    </td>
                    <td>
                      <div className="font-medium text-text-primary">{q.appointment?.patient?.name || "Unknown Patient"}</div>
                      <div className="text-xs text-muted mt-1">{q.appointment?.patient?.phone || "No phone"}</div>
                    </td>
                    <td>
                      <span className={`badge ${q.status === 'in-progress' ? 'badge-primary' : q.status === 'done' ? 'badge-success' : q.status === 'skipped' ? 'badge-danger' : 'badge-warning'}`}>
                        {q.status.replace('-', ' ')}
                      </span>
                    </td>
                    <td className="text-right">
                      {q.status === 'waiting' && (
                        <div className="flex gap-2 justify-end">
                          <button className="btn btn-primary" style={{ padding: "0.5rem 1rem", fontSize: "0.875rem" }} onClick={() => updateStatus(q.id, 'in-progress')}>
                            Start Consultation
                          </button>
                          <button className="btn btn-outline" style={{ padding: "0.5rem 1rem", fontSize: "0.875rem", borderColor: "var(--danger)", color: "var(--danger)" }} onClick={() => updateStatus(q.id, 'skipped')}>
                            Skip
                          </button>
                        </div>
                      )}
                      {q.status === 'in-progress' && (
                         <button className="btn btn-success" style={{ padding: "0.5rem 1rem", fontSize: "0.875rem", backgroundColor: "var(--success)", color: "white" }} onClick={() => updateStatus(q.id, 'done')}>
                           Mark as Done
                         </button>
                      )}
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

export default Queue;