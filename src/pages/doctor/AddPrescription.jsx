import { useState } from "react";
import API from "../../api/axios";
import toast from "react-hot-toast";

function AddPrescription({ appointmentId, onSuccess }) {
  const [medicines, setMedicines] = useState([{ name: "", dosage: "", duration: "" }]);
  const [notes, setNotes] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const addMedicine = () => {
    setMedicines([...medicines, { name: "", dosage: "", duration: "" }]);
  };

  const removeMedicine = (index) => {
    if (medicines.length === 1) return;
    setMedicines(medicines.filter((_, i) => i !== index));
  };

  const updateMedicine = (index, field, value) => {
    const updated = [...medicines];
    updated[index][field] = value;
    setMedicines(updated);
  };

  const submit = async () => {
    // Basic validation: ensure at least one medicine has a name and notes are present
    const hasValidMedicine = medicines.some(m => m.name.trim() !== "");
    if (!hasValidMedicine) return toast.error("Please add at least one medicine.");
    if (!notes.trim()) return toast.error("Please add doctor notes.");
    
    // Filter out empty medicine slots before sending
    const cleanedMedicines = medicines.filter(m => m.name.trim() !== "");
    
    setIsLoading(true);
    
    try {
      await API.post(`/prescriptions/${appointmentId}`, {
        medicines: cleanedMedicines,
        notes: notes
      });
      toast.success("Prescription Added Successfully");
      setMedicines([{ name: "", dosage: "", duration: "" }]);
      setNotes("");
      if (onSuccess) onSuccess();
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.error || err.response?.data?.message || "Error adding prescription");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="card" style={{ marginTop: "1.5rem", padding: "1.5rem", border: "1px solid var(--brand-100)" }}>
      <div className="flex items-center gap-2 mb-6">
        <div style={{ background: "var(--brand-50)", padding: "8px", borderRadius: "8px" }}>
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--brand-600)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 2a2 2 0 0 0-2 2v5H4a2 2 0 0 0-2 2v2c0 1.1.9 2 2 2h5v5c0 1.1.9 2 2 2h2a2 2 0 0 0 2-2v-5h5a2 2 0 0 0 2-2v-2a2 2 0 0 0-2-2h-5V4a2 2 0 0 0-2-2h-2z"/></svg>
        </div>
        <div>
          <h3 className="text-sm font-bold" style={{ margin: 0, color: "var(--text-primary)" }}>Create Prescription</h3>
          <p className="text-xs text-muted" style={{ margin: 0 }}>Add medications and clinical instructions</p>
        </div>
      </div>
      
      <div className="flex flex-col gap-4 mb-6">
        {medicines.map((med, index) => (
          <div key={index} className="p-4 rounded-xl border border-border-light bg-bg-primary transition-all hover:border-brand-200">
            <div className="flex justify-between items-center mb-3">
              <span className="text-xs font-bold text-brand-600 uppercase tracking-wider">Medication #{index + 1}</span>
              {medicines.length > 1 && (
                <button 
                  className="text-danger hover:opacity-80 transition-opacity" 
                  onClick={() => removeMedicine(index)}
                  title="Remove Medication"
                  style={{ background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center" }}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>
                </button>
              )}
            </div>
            <div className="flex flex-col gap-3">
              <div className="form-group mb-0">
                <input 
                  className="input-field text-sm" 
                  placeholder="Medicine Name (e.g. Amoxicillin 500mg)" 
                  value={med.name}
                  onChange={(e) => updateMedicine(index, 'name', e.target.value)}
                />
              </div>
              <div className="flex gap-3">
                <div className="form-group mb-0 flex-1">
                  <input 
                    className="input-field text-sm" 
                    placeholder="Dosage (e.g. 1-0-1)" 
                    value={med.dosage}
                    onChange={(e) => updateMedicine(index, 'dosage', e.target.value)}
                  />
                </div>
                <div className="form-group mb-0 flex-1">
                  <input 
                    className="input-field text-sm" 
                    placeholder="Duration (e.g. 7 Days)" 
                    value={med.duration}
                    onChange={(e) => updateMedicine(index, 'duration', e.target.value)}
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <button 
        className="btn btn-outline btn-sm mb-6 w-full" 
        onClick={addMedicine}
        style={{ borderStyle: "dashed", backgroundColor: "var(--bg-tertiary)", color: "var(--brand-700)" }}
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: "4px" }}><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
        Add Another Medication
      </button>
      
      <div className="form-group mb-6">
        <label className="form-label text-xs font-bold uppercase tracking-wider color-muted">Clinical Notes & Instructions</label>
        <textarea 
          className="input-field" 
          placeholder="e.g. Take with warm water after meals. Avoid cold drinks." 
          rows="3"
          value={notes}
          style={{ minHeight: "100px", resize: "vertical" }}
          onChange={(e) => setNotes(e.target.value)}
        ></textarea>
      </div>
      
      <button 
        className="btn btn-primary btn-full" 
        onClick={submit} 
        disabled={isLoading || !notes.trim() || medicines.every(m => !m.name.trim())}
      >
        {isLoading ? (
          <>
            <svg className="animate-spin" style={{ marginRight: "8px" }} xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>
            Saving Prescription...
          </>
        ) : (
          <>
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: "8px" }}><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></svg>
            Finalize & Save Prescription
          </>
        )}
      </button>
    </div>
  );
}

export default AddPrescription;