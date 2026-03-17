import { useState } from "react";
import API from "../../api/axios";
import toast from "react-hot-toast";

function AddReport({ appointmentId, onSuccess }) {
  const [diagnosis, setDiagnosis] = useState("");
  const [testRecommended, setTestRecommended] = useState("");
  const [remarks, setRemarks] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const submit = async () => {
    if (!diagnosis.trim()) return toast.error("Diagnosis is required");
    setIsLoading(true);

    try {
      await API.post(`/reports/${appointmentId}`, {
        diagnosis,
        testRecommended,
        remarks
      });
      toast.success("Medical Report Saved Successfully");
      setDiagnosis("");
      setTestRecommended("");
      setRemarks("");
      if (onSuccess) onSuccess();
    } catch(err) {
      console.error(err);
      toast.error(err.response?.data?.error || err.response?.data?.message || "Error adding report");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="card" style={{ marginTop: "1.5rem", padding: "1.5rem", border: "1px solid var(--success-bg)" }}>
      <div className="flex items-center gap-2 mb-6">
        <div style={{ background: "var(--success-bg)", padding: "8px", borderRadius: "8px", color: "var(--success)" }}>
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><line x1="16" x2="8" y1="13" y2="13"/><line x1="16" x2="8" y1="17" y2="17"/><line x1="10" x2="8" y1="9" y2="9"/></svg>
        </div>
        <div>
          <h3 className="text-sm font-bold" style={{ margin: 0, color: "var(--text-primary)" }}>Diagnosis Report</h3>
          <p className="text-xs text-muted" style={{ margin: 0 }}>Record findings and recommendations</p>
        </div>
      </div>
      
      <div className="flex flex-col gap-5 mb-6">
        <div className="form-group mb-0">
          <label className="form-label text-xs font-bold uppercase tracking-wider color-muted">Primary Diagnosis <span className="text-danger">*</span></label>
          <input 
            className="input-field" 
            placeholder="e.g. Acute Respiratory Infection" 
            value={diagnosis}
            onChange={(e) => setDiagnosis(e.target.value)}
          />
        </div>
        
        <div className="form-group mb-0">
          <label className="form-label text-xs font-bold uppercase tracking-wider color-muted">Recommended Tests (Optional)</label>
          <input 
            className="input-field" 
            placeholder="e.g. CBC, X-Ray, Blood Sugar" 
            value={testRecommended}
            onChange={(e) => setTestRecommended(e.target.value)}
          />
        </div>

        <div className="form-group mb-0">
          <label className="form-label text-xs font-bold uppercase tracking-wider color-muted">Clinical Remarks & Observations</label>
          <textarea 
            className="input-field" 
            placeholder="e.g. Patient presents with mild fever and persistent cough. Vitals stable." 
            rows="3"
            value={remarks}
            style={{ minHeight: "100px", resize: "vertical" }}
            onChange={(e) => setRemarks(e.target.value)}
          ></textarea>
        </div>
      </div>
      
      <button 
        className="btn btn-primary btn-full" 
        onClick={submit} 
        disabled={isLoading || !diagnosis.trim()}
        style={{ backgroundColor: "var(--success)", borderColor: "var(--success)" }}
      >
        {isLoading ? (
          <>
            <svg className="animate-spin" style={{ marginRight: "8px" }} xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>
            Saving Report...
          </>
        ) : (
          <>
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: "8px" }}><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></svg>
            Finalize & Save Report
          </>
        )}
      </button>
    </div>
  );
}

export default AddReport;