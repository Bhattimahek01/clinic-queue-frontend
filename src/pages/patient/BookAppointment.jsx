import { useState } from "react";
import API from "../../api/axios";
import toast from "react-hot-toast";

function BookAppointment() {
  const [appointmentDate, setDate] = useState("");
  const [timeSlot, setTimeSlot] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!appointmentDate || !timeSlot) {
      return toast.error("Please select both date and time slot");
    }

    setLoading(true);
    try {
      await API.post("/appointments", {
        appointmentDate,
        timeSlot
      });
      toast.success("Appointment Booked Successfully!");
      setDate("");
      setTimeSlot("");
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.error || err.response?.data?.message || "Failed to book appointment");
    } finally {
      setLoading(false);
    }
  };

  const slots = [
    "09:00-09:15", "09:30-09:45", "10:00-10:15", "10:30-10:45",
    "11:00-11:15", "11:30-11:45", "12:00-12:15", "02:00-02:15",
    "02:30-02:45", "03:00-03:15", "03:30-03:45", "04:00-04:15",
    "04:30-04:45", "05:00-05:15"
  ];

  return (
    <div className="container py-8" style={{ maxWidth: "600px" }}>
      <div className="mb-10 text-center">
        <h1 style={{ marginBottom: "0.5rem", fontSize: "2.5rem", fontWeight: "800" }}>Book Appointment</h1>
        <p className="text-muted" style={{ fontSize: "1.1rem" }}>Schedule your next visit with our medical experts.</p>
      </div>
      
      <div className="card p-8" style={{ boxShadow: "var(--shadow-lg)", border: "1px solid var(--brand-100)" }}>
        <div className="flex items-center gap-3 mb-8">
           <div style={{ background: "var(--brand-50)", padding: "10px", borderRadius: "10px", color: "var(--brand-600)" }}>
             <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h8"/><path d="M16 2v4"/><path d="M8 2v4"/><path d="M3 10h18"/><path d="m19 16 2 2-2 2"/><path d="m21 16-2 2 2 2"/></svg>
           </div>
           <div>
             <h3 className="text-base font-bold" style={{ margin: 0 }}>Schedule Visit</h3>
             <p className="text-xs text-muted" style={{ margin: 0 }}>Select your preferred date and time</p>
           </div>
        </div>

        <div className="form-group mb-6">
          <label className="form-label text-xs font-bold uppercase tracking-wider">Preferred Date</label>
          <div className="relative">
            <input 
              type="date" 
              className="input-field"
              min={new Date().toISOString().split('T')[0]}
              value={appointmentDate}
              style={{ paddingLeft: "3rem" }}
              onChange={(e)=>setDate(e.target.value)} 
            />
            <div style={{ position: "absolute", left: "1rem", top: "50%", transform: "translateY(-50%)", color: "var(--brand-600)", opacity: 0.6 }}>
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>
            </div>
          </div>
        </div>
        
        <div className="form-group mb-8">
          <label className="form-label text-xs font-bold uppercase tracking-wider">Available Time Slots</label>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mt-2">
            {slots.map(slot => (
              <button
                key={slot}
                type="button"
                className={`btn btn-sm ${timeSlot === slot ? 'btn-primary' : 'btn-outline'}`}
                style={{ fontSize: "0.75rem", padding: "0.6rem" }}
                onClick={() => setTimeSlot(slot)}
              >
                {slot.replace('-', ' - ')}
              </button>
            ))}
          </div>
        </div>
        
        <button 
          className="btn btn-primary btn-full py-4 mt-4" 
          onClick={handleSubmit} 
          disabled={loading || !appointmentDate || !timeSlot}
          style={{ borderRadius: "var(--radius-lg)", fontSize: "1.1rem", fontWeight: "700" }}
        >
          {loading ? (
            <>
              <svg className="animate-spin" style={{ marginRight: "10px" }} xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>
              Confirming Booking...
            </>
          ) : (
            <>
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: "10px" }}><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
              Complete Booking
            </>
          )}
        </button>

        <p className="text-center text-xs text-muted mt-6 px-4">
          By booking this appointment, you agree to our clinic's terms of service and privacy policy. 
          A confirmation token will be generated upon booking.
        </p>
      </div>
    </div>
  );
}

export default BookAppointment;