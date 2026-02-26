import { useState } from "react";
import { useApp } from "../context/AppContext.jsx";

const categories = ["All Categories", "Recreation", "Cultural", "Shopping", "Dining", "Entertainment"];

export default function AmenitiesPage() {
  const { amenitiesData, setCurrentPage } = useApp();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All Categories");
  const [showDropdown, setShowDropdown] = useState(false);

  const filtered = amenitiesData.filter(a => {
    const matchSearch = a.name.toLowerCase().includes(search.toLowerCase());
    const matchCat = category === "All Categories" || a.category === category;
    return matchSearch && matchCat;
  });

  const categoryCounts = categories.slice(1).reduce((acc, cat) => {
    acc[cat] = amenitiesData.filter(a => a.category === cat).length;
    return acc;
  }, {});

  return (
    <div style={{ padding: "32px 40px", fontFamily: "'Segoe UI', system-ui, sans-serif" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "6px" }}>
        <span style={{ fontSize: "28px" }}>🎭</span>
        <h1 style={{ fontSize: "28px", fontWeight: 700, color: "#111", margin: 0 }}>City Amenities</h1>
      </div>
      <p style={{ color: "#888", fontSize: "14px", marginBottom: "28px" }}>Explore recreational, cultural, and entertainment venues throughout the city</p>

      {/* Search & Filter */}
      <div style={{ background: "#fff", borderRadius: "12px", padding: "20px", border: "1px solid #e5e7eb", marginBottom: "24px", display: "flex", gap: "16px" }}>
        <div style={{ flex: 1, position: "relative" }}>
          <span style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)", color: "#888" }}>🔍</span>
          <input type="text" placeholder="Search amenities..." value={search} onChange={e => setSearch(e.target.value)}
            style={{ width: "100%", padding: "10px 12px 10px 36px", borderRadius: "8px", border: "1px solid #e5e7eb", fontSize: "14px", outline: "none", background: "#f9fafb", boxSizing: "border-box" }}
          />
        </div>
        <div style={{ position: "relative", minWidth: "200px" }}>
          <button onClick={() => setShowDropdown(!showDropdown)} style={{
            width: "100%", padding: "10px 16px", borderRadius: "8px", border: "1px solid #e5e7eb",
            background: "#f9fafb", fontSize: "14px", cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center",
          }}>
            {category} <span>▾</span>
          </button>
          {showDropdown && (
            <div style={{ position: "absolute", top: "100%", left: 0, right: 0, zIndex: 10, background: "#fff", border: "1px solid #e5e7eb", borderRadius: "8px", boxShadow: "0 4px 16px rgba(0,0,0,0.1)", marginTop: "4px" }}>
              {categories.map(c => (
                <div key={c} onClick={() => { setCategory(c); setShowDropdown(false); }} style={{ padding: "10px 16px", cursor: "pointer", fontSize: "14px", display: "flex", justifyContent: "space-between", background: category === c ? "#f9fafb" : "#fff" }}
                  onMouseEnter={e => e.currentTarget.style.background = "#f3f4f6"}
                  onMouseLeave={e => e.currentTarget.style.background = category === c ? "#f9fafb" : "#fff"}
                >
                  {c} {category === c && <span style={{ color: "#111" }}>✓</span>}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Grid */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", marginBottom: "24px" }}>
        {filtered.map(amenity => (
          <div key={amenity.id} style={{ background: "#fff", borderRadius: "12px", border: "1px solid #e5e7eb", overflow: "hidden" }}>
            <div style={{ position: "relative" }}>
              <img src={amenity.image} alt={amenity.name}
                style={{ width: "100%", height: "200px", objectFit: "cover", display: "block" }}
                onError={e => { e.target.style.background = "#f3f4f6"; e.target.src = ""; }}
              />
              {amenity.rating && (
                <div style={{
                  position: "absolute", top: "12px", right: "12px",
                  background: "rgba(0,0,0,0.75)", borderRadius: "20px",
                  padding: "4px 10px", display: "flex", alignItems: "center", gap: "4px",
                }}>
                  <span style={{ color: "#fbbf24" }}>★</span>
                  <span style={{ color: "#fff", fontSize: "13px", fontWeight: 600 }}>{amenity.rating}</span>
                </div>
              )}
            </div>
            <div style={{ padding: "20px" }}>
              <h3 style={{ fontSize: "17px", fontWeight: 700, margin: "0 0 6px", color: "#111" }}>{amenity.name}</h3>
              <p style={{ fontSize: "13px", color: "#888", margin: "0 0 12px" }}>{amenity.description}</p>
              <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "12px", fontSize: "13px", color: "#666" }}>
                <span>📍</span> {amenity.location}
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ padding: "3px 10px", borderRadius: "6px", fontSize: "12px", background: "#f3f4f6", color: "#555" }}>
                  {amenity.category}
                </span>
                <span style={{ fontSize: "12px", color: "#888" }}>
                  💬 {amenity.reviews.length} reviews
                </span>
              </div>
              <button onClick={() => setCurrentPage("feedback")} style={{
                width: "100%", marginTop: "12px", padding: "9px",
                borderRadius: "8px", border: "1px solid #e5e7eb", background: "transparent",
                cursor: "pointer", fontSize: "13px", color: "#555", fontWeight: 500,
              }}>
                View Reviews & Add Feedback
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Category stats */}
      <div style={{ background: "#fff", borderRadius: "12px", border: "1px solid #e5e7eb", padding: "24px" }}>
        <h3 style={{ fontSize: "16px", fontWeight: 700, margin: "0 0 16px" }}>Amenities by Category</h3>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: "12px" }}>
          {Object.entries(categoryCounts).map(([cat, count]) => (
            <div key={cat} style={{ textAlign: "center", padding: "16px", background: "#f9fafb", borderRadius: "10px" }}>
              <div style={{ fontSize: "24px", fontWeight: 700, color: "#e91e8c", marginBottom: "4px" }}>{count}</div>
              <div style={{ fontSize: "12px", color: "#666" }}>{cat}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
