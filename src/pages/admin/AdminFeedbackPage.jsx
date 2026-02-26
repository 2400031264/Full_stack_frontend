import { useApp } from "../../context/AppContext.jsx";

function StarRating({ value }) {
  return (
    <div style={{ display: "flex", gap: "2px" }}>
      {[1, 2, 3, 4, 5].map(star => (
        <span key={star} style={{ fontSize: "18px", color: star <= value ? "#fbbf24" : "#d1d5db" }}>★</span>
      ))}
    </div>
  );
}

export default function AdminFeedbackPage() {
  const { feedback } = useApp();

  return (
    <div style={{ padding: "32px 40px", fontFamily: "'Segoe UI', system-ui, sans-serif" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "6px" }}>
        <span style={{ fontSize: "28px", color: "#7c3aed" }}>💬</span>
        <h1 style={{ fontSize: "28px", fontWeight: 700, color: "#111", margin: 0 }}>Manage Feedback</h1>
      </div>
      <p style={{ color: "#888", fontSize: "14px", marginBottom: "28px" }}>Review citizen feedback on amenities</p>

      {feedback.length === 0 && (
        <div style={{ textAlign: "center", padding: "60px", background: "#fff", borderRadius: "12px", border: "1px solid #e5e7eb", color: "#888" }}>
          No feedback submitted yet.
        </div>
      )}

      <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
        {feedback.map(fb => (
          <div key={fb.id} style={{ background: "#fff", borderRadius: "12px", padding: "22px 28px", border: "1px solid #e5e7eb" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "14px" }}>
              <div style={{ display: "flex", gap: "14px", alignItems: "center" }}>
                <div style={{
                  width: "42px", height: "42px", borderRadius: "50%",
                  background: "#f3e8ff", display: "flex", alignItems: "center",
                  justifyContent: "center", fontSize: "18px",
                }}>👤</div>
                <div>
                  <div style={{ fontSize: "15px", fontWeight: 700, color: "#111" }}>{fb.author}</div>
                  <div style={{ fontSize: "13px", color: "#888" }}>
                    For: <strong style={{ color: "#7c3aed" }}>{fb.amenityName}</strong>
                  </div>
                </div>
              </div>
              <div style={{ textAlign: "right" }}>
                <StarRating value={fb.rating} />
                <div style={{ fontSize: "12px", color: "#888", marginTop: "4px" }}>{fb.date}</div>
              </div>
            </div>
            <p style={{ fontSize: "14px", color: "#555", margin: 0, lineHeight: 1.6 }}>{fb.comment}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
