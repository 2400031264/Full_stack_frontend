import { useApp } from "../../context/AppContext.jsx";

export default function AdminAmenitiesPage() {
  const { amenitiesData, feedback } = useApp();

  const getReviewCount = (id) => feedback.filter(f => f.amenityId === id).length;
  const getAvgRating = (id) => {
    const fb = feedback.filter(f => f.amenityId === id);
    if (!fb.length) return null;
    return (fb.reduce((s, f) => s + f.rating, 0) / fb.length).toFixed(1);
  };

  return (
    <div style={{ padding: "32px 40px", fontFamily: "'Segoe UI', system-ui, sans-serif" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "6px" }}>
        <span style={{ fontSize: "28px", color: "#7c3aed" }}>🎭</span>
        <h1 style={{ fontSize: "28px", fontWeight: 700, color: "#111", margin: 0 }}>Manage Amenities</h1>
      </div>
      <p style={{ color: "#888", fontSize: "14px", marginBottom: "28px" }}>View and monitor city amenities performance</p>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
        {amenitiesData.map(amenity => {
          const reviewCount = getReviewCount(amenity.id);
          const avgRating = getAvgRating(amenity.id) || amenity.rating;
          return (
            <div key={amenity.id} style={{
              background: "#fff", borderRadius: "12px", padding: "22px",
              border: "1px solid #e5e7eb",
              transition: "box-shadow 0.15s",
            }}
              onMouseEnter={e => e.currentTarget.style.boxShadow = "0 4px 16px rgba(0,0,0,0.08)"}
              onMouseLeave={e => e.currentTarget.style.boxShadow = "none"}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "10px" }}>
                <h3 style={{ fontSize: "17px", fontWeight: 700, margin: 0, color: "#111" }}>{amenity.name}</h3>
                {avgRating && (
                  <div style={{
                    display: "flex", alignItems: "center", gap: "4px",
                    background: "#fefce8", padding: "4px 10px", borderRadius: "20px",
                  }}>
                    <span style={{ color: "#fbbf24" }}>★</span>
                    <span style={{ fontSize: "13px", fontWeight: 700, color: "#111" }}>{avgRating}</span>
                  </div>
                )}
              </div>
              <p style={{ fontSize: "13px", color: "#888", margin: "0 0 10px" }}>{amenity.description}</p>
              <div style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "12px" }}>
                <span style={{ fontSize: "13px", color: "#666" }}>📍 {amenity.location}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ padding: "3px 10px", borderRadius: "6px", fontSize: "12px", background: "#f3f4f6", color: "#555" }}>
                  {amenity.category}
                </span>
                <span style={{ fontSize: "13px", color: "#888" }}>💬 {reviewCount} reviews</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
