import { useState } from "react";
import { useApp } from "../context/AppContext.jsx";

const ratingLabels = { 1: "Poor", 2: "Fair", 3: "Good", 4: "Very Good", 5: "Excellent" };

function StarRating({ value, onChange }) {
  const [hover, setHover] = useState(0);
  return (
    <div style={{ display: "flex", gap: "4px" }}>
      {[1, 2, 3, 4, 5].map(star => (
        <span key={star}
          onClick={() => onChange && onChange(star)}
          onMouseEnter={() => onChange && setHover(star)}
          onMouseLeave={() => onChange && setHover(0)}
          style={{ fontSize: "22px", cursor: onChange ? "pointer" : "default", color: star <= (hover || value) ? "#fbbf24" : "#d1d5db" }}
        >★</span>
      ))}
    </div>
  );
}

export default function FeedbackPage() {
  const { feedback, addFeedback, amenitiesData } = useApp();
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ amenityId: "", rating: 5, comment: "" });
  const [filterAmenity, setFilterAmenity] = useState("all");
  const [success, setSuccess] = useState(false);

  const handleSubmit = () => {
    if (!form.amenityId || !form.comment) return;
    addFeedback(form);
    setForm({ amenityId: "", rating: 5, comment: "" });
    setShowForm(false);
    setSuccess(true);
    setTimeout(() => setSuccess(false), 3000);
  };

  const filtered = filterAmenity === "all" ? feedback : feedback.filter(f => f.amenityId === parseInt(filterAmenity));

  // Average ratings
  const avgRatings = amenitiesData.map(a => {
    const aFeedback = feedback.filter(f => f.amenityId === a.id);
    const avg = aFeedback.length > 0 ? (aFeedback.reduce((sum, f) => sum + f.rating, 0) / aFeedback.length).toFixed(1) : null;
    return { ...a, avgRating: avg ? parseFloat(avg) : null, reviewCount: aFeedback.length };
  });

  return (
    <div style={{ padding: "32px 40px", fontFamily: "'Segoe UI', system-ui, sans-serif" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "6px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <span style={{ fontSize: "28px" }}>💬</span>
          <h1 style={{ fontSize: "28px", fontWeight: 700, color: "#111", margin: 0 }}>Amenity Feedback</h1>
        </div>
        <button onClick={() => setShowForm(!showForm)} style={{
          padding: "10px 18px", borderRadius: "10px", background: "#111", color: "#fff",
          border: "none", fontWeight: 600, fontSize: "14px", cursor: "pointer",
        }}>
          + Add Feedback
        </button>
      </div>
      <p style={{ color: "#888", fontSize: "14px", marginBottom: "28px" }}>Share your experience and provide feedback on city amenities</p>

      {success && (
        <div style={{ background: "#f0fdf4", border: "1px solid #86efac", borderRadius: "10px", padding: "12px 16px", marginBottom: "20px", color: "#16a34a", fontSize: "14px" }}>
          ✓ Feedback submitted successfully!
        </div>
      )}

      {/* Form */}
      {showForm && (
        <div style={{ background: "#fff", borderRadius: "12px", border: "1px solid #e5e7eb", padding: "28px", marginBottom: "24px" }}>
          <h3 style={{ fontSize: "17px", fontWeight: 700, margin: "0 0 4px" }}>Submit Feedback</h3>
          <p style={{ fontSize: "13px", color: "#888", margin: "0 0 24px" }}>Help us improve by sharing your thoughts and experiences</p>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "16px" }}>
            <div>
              <label style={{ display: "block", fontSize: "13px", fontWeight: 600, color: "#374151", marginBottom: "6px" }}>Select Amenity *</label>
              <select value={form.amenityId} onChange={e => setForm({ ...form, amenityId: e.target.value })}
                style={{ width: "100%", padding: "10px 14px", borderRadius: "8px", border: "1px solid #e5e7eb", fontSize: "14px", outline: "none", background: "#f9fafb", boxSizing: "border-box" }}
              >
                <option value="">Choose an amenity</option>
                {amenitiesData.map(a => <option key={a.id} value={a.id}>{a.name}</option>)}
              </select>
            </div>
            <div>
              <label style={{ display: "block", fontSize: "13px", fontWeight: 600, color: "#374151", marginBottom: "6px" }}>Rating *</label>
              <div style={{ padding: "8px 0", display: "flex", alignItems: "center", gap: "10px" }}>
                <StarRating value={form.rating} onChange={v => setForm({ ...form, rating: v })} />
                <span style={{ fontSize: "14px", color: "#555" }}>{ratingLabels[form.rating]}</span>
              </div>
            </div>
          </div>

          <div style={{ marginBottom: "20px" }}>
            <label style={{ display: "block", fontSize: "13px", fontWeight: 600, color: "#374151", marginBottom: "6px" }}>Your Feedback *</label>
            <textarea value={form.comment} onChange={e => setForm({ ...form, comment: e.target.value })}
              placeholder="Share your experience..."
              rows={4}
              style={{ width: "100%", padding: "10px 14px", borderRadius: "8px", border: "1px solid #e5e7eb", fontSize: "14px", outline: "none", background: "#f9fafb", boxSizing: "border-box", resize: "vertical" }}
            />
          </div>

          <div style={{ display: "flex", justifyContent: "flex-end", gap: "12px" }}>
            <button onClick={() => setShowForm(false)} style={{ padding: "10px 20px", borderRadius: "8px", border: "1px solid #e5e7eb", background: "transparent", cursor: "pointer", fontSize: "14px", color: "#555" }}>Cancel</button>
            <button onClick={handleSubmit} style={{ padding: "10px 24px", borderRadius: "8px", background: "#111", color: "#fff", border: "none", fontWeight: 600, fontSize: "14px", cursor: "pointer" }}>Submit Feedback</button>
          </div>
        </div>
      )}

      {/* Filter */}
      <div style={{ background: "#fff", borderRadius: "12px", border: "1px solid #e5e7eb", padding: "16px 20px", marginBottom: "24px", display: "flex", alignItems: "center", gap: "12px" }}>
        <span style={{ fontSize: "13px", fontWeight: 600, color: "#374151" }}>Filter by Amenity:</span>
        <select value={filterAmenity} onChange={e => setFilterAmenity(e.target.value)}
          style={{ padding: "6px 12px", borderRadius: "8px", border: "1px solid #e5e7eb", fontSize: "14px", outline: "none", background: "#f9fafb" }}
        >
          <option value="all">All Amenities</option>
          {amenitiesData.map(a => <option key={a.id} value={a.id}>{a.name}</option>)}
        </select>
      </div>

      {/* Community Feedback */}
      <h2 style={{ fontSize: "18px", fontWeight: 700, color: "#111", marginBottom: "16px" }}>Community Feedback</h2>
      <div style={{ display: "flex", flexDirection: "column", gap: "16px", marginBottom: "28px" }}>
        {filtered.map(fb => (
          <div key={fb.id} style={{ background: "#fff", borderRadius: "12px", border: "1px solid #e5e7eb", padding: "20px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "12px" }}>
              <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
                <div style={{ width: "36px", height: "36px", borderRadius: "50%", background: "#dbeafe", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "16px" }}>👤</div>
                <div>
                  <div style={{ fontSize: "15px", fontWeight: 600, color: "#111" }}>{fb.author}</div>
                  <div style={{ fontSize: "12px", color: "#888" }}>{fb.amenityName}</div>
                </div>
              </div>
              <div style={{ textAlign: "right" }}>
                <StarRating value={fb.rating} />
                <div style={{ fontSize: "12px", color: "#888", marginTop: "4px" }}>📅 {fb.date}</div>
              </div>
            </div>
            <p style={{ fontSize: "14px", color: "#555", margin: 0 }}>{fb.comment}</p>
          </div>
        ))}
        {filtered.length === 0 && (
          <div style={{ textAlign: "center", padding: "40px", color: "#888", background: "#fff", borderRadius: "12px", border: "1px solid #e5e7eb" }}>
            No feedback yet.
          </div>
        )}
      </div>

      {/* Average Ratings */}
      <div style={{ background: "#fff", borderRadius: "12px", border: "1px solid #e5e7eb", padding: "24px" }}>
        <h3 style={{ fontSize: "16px", fontWeight: 700, margin: "0 0 16px" }}>Average Ratings by Amenity</h3>
        <div style={{ display: "flex", flexDirection: "column", gap: "1px" }}>
          {avgRatings.map(a => (
            <div key={a.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 4px", borderBottom: "1px solid #f3f4f6" }}>
              <div>
                <div style={{ fontSize: "15px", fontWeight: 600, color: "#111" }}>{a.name}</div>
                <div style={{ fontSize: "12px", color: "#888" }}>{a.reviewCount} {a.reviewCount === 1 ? "review" : "reviews"}</div>
              </div>
              {a.avgRating ? (
                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <StarRating value={Math.round(a.avgRating)} />
                  <span style={{ fontSize: "16px", fontWeight: 700, color: "#111" }}>{a.avgRating.toFixed(1)}</span>
                </div>
              ) : (
                <span style={{ fontSize: "13px", color: "#aaa" }}>No ratings yet</span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
