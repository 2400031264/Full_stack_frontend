import { useState } from "react";
import { publicServices } from "../data/cityData.jsx";

const categories = ["All Services", "Healthcare", "Education", "Transportation", "Utilities", "Emergency"];

export default function PublicServicesPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All Services");
  const [showDropdown, setShowDropdown] = useState(false);

  const filtered = publicServices.filter(s => {
    const matchSearch = s.name.toLowerCase().includes(search.toLowerCase());
    const matchCat = category === "All Services" || s.category === category;
    return matchSearch && matchCat;
  });

  const operational = publicServices.filter(s => s.status === "operational").length;

  return (
    <div style={{ padding: "32px 40px", fontFamily: "'Segoe UI', system-ui, sans-serif" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "6px" }}>
        <span style={{ fontSize: "28px" }}>🏢</span>
        <h1 style={{ fontSize: "28px", fontWeight: 700, color: "#111", margin: 0 }}>Public Services</h1>
      </div>
      <p style={{ color: "#888", fontSize: "14px", marginBottom: "28px" }}>Access information about essential city services and facilities</p>

      {/* Search & Filter */}
      <div style={{
        background: "#fff", borderRadius: "12px", padding: "20px",
        border: "1px solid #e5e7eb", marginBottom: "24px",
        display: "flex", gap: "16px",
      }}>
        <div style={{ flex: 1, position: "relative" }}>
          <span style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)", color: "#888" }}>🔍</span>
          <input
            type="text"
            placeholder="Search services..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={{
              width: "100%", padding: "10px 12px 10px 36px", borderRadius: "8px",
              border: "1px solid #e5e7eb", fontSize: "14px", outline: "none",
              boxSizing: "border-box", background: "#f9fafb",
            }}
          />
        </div>
        <div style={{ position: "relative", minWidth: "200px" }}>
          <button onClick={() => setShowDropdown(!showDropdown)} style={{
            width: "100%", padding: "10px 16px", borderRadius: "8px",
            border: "1px solid #e5e7eb", background: "#f9fafb",
            fontSize: "14px", cursor: "pointer", display: "flex",
            justifyContent: "space-between", alignItems: "center",
          }}>
            {category} <span>▾</span>
          </button>
          {showDropdown && (
            <div style={{
              position: "absolute", top: "100%", left: 0, right: 0, zIndex: 10,
              background: "#fff", border: "1px solid #e5e7eb", borderRadius: "8px",
              boxShadow: "0 4px 16px rgba(0,0,0,0.1)", marginTop: "4px",
            }}>
              {categories.map(c => (
                <div key={c} onClick={() => { setCategory(c); setShowDropdown(false); }} style={{
                  padding: "10px 16px", cursor: "pointer", fontSize: "14px",
                  display: "flex", justifyContent: "space-between",
                  background: category === c ? "#f9fafb" : "#fff",
                  color: "#111",
                }}
                  onMouseEnter={e => e.currentTarget.style.background = "#f3f4f6"}
                  onMouseLeave={e => e.currentTarget.style.background = category === c ? "#f9fafb" : "#fff"}
                >
                  {c} {category === c && <span>✓</span>}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Services List */}
      <div style={{ display: "flex", flexDirection: "column", gap: "16px", marginBottom: "24px" }}>
        {filtered.map(service => (
          <div key={service.id} style={{
            background: "#fff", borderRadius: "12px", padding: "24px",
            border: "1px solid #e5e7eb",
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div style={{ display: "flex", gap: "16px" }}>
                <div style={{
                  width: "44px", height: "44px", borderRadius: "10px",
                  background: "#f0f4ff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "22px",
                }}>
                  {service.category === "Healthcare" ? "🏥" :
                   service.category === "Transportation" ? "🚌" :
                   service.category === "Education" ? "🎓" : "🚒"}
                </div>
                <div>
                  <h3 style={{ fontSize: "17px", fontWeight: 700, margin: "0 0 4px", color: "#111" }}>{service.name}</h3>
                  <p style={{ fontSize: "13px", color: "#888", margin: 0 }}>{service.description}</p>
                </div>
              </div>
              {service.status && (
                <span style={{
                  padding: "4px 12px", borderRadius: "20px", fontSize: "12px", fontWeight: 600,
                  background: "#dcfce7", color: "#16a34a",
                  display: "flex", alignItems: "center", gap: "4px",
                }}>
                  ↑ {service.status}
                </span>
              )}
            </div>
            <div style={{ display: "flex", gap: "32px", marginTop: "16px", flexWrap: "wrap" }}>
              <div>
                <div style={{ fontSize: "12px", color: "#888", marginBottom: "2px", display: "flex", alignItems: "center", gap: "4px" }}>
                  📞 Contact
                </div>
                <div style={{ fontSize: "14px", fontWeight: 600, color: "#111" }}>{service.contact}</div>
              </div>
              <div>
                <div style={{ fontSize: "12px", color: "#888", marginBottom: "2px", display: "flex", alignItems: "center", gap: "4px" }}>
                  📍 Address
                </div>
                <div style={{ fontSize: "14px", fontWeight: 600, color: "#111" }}>{service.address}</div>
              </div>
              {service.hours && (
                <div>
                  <div style={{ fontSize: "12px", color: "#888", marginBottom: "2px", display: "flex", alignItems: "center", gap: "4px" }}>
                    🕐 Hours
                  </div>
                  <div style={{ fontSize: "14px", fontWeight: 600, color: "#111" }}>{service.hours}</div>
                </div>
              )}
            </div>
            <div style={{ marginTop: "14px" }}>
              <span style={{
                padding: "3px 10px", borderRadius: "6px", fontSize: "12px",
                background: "#f3f4f6", color: "#555",
              }}>{service.category}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Stats */}
      <div style={{ background: "#fff", borderRadius: "12px", border: "1px solid #e5e7eb", padding: "24px" }}>
        <h3 style={{ fontSize: "16px", fontWeight: 700, margin: "0 0 16px", color: "#111" }}>Service Statistics</h3>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "16px" }}>
          {[
            { label: "Operational", value: operational, color: "#16a34a", bg: "#f0fdf4" },
            { label: "Under Maintenance", value: 0, color: "#ca8a04", bg: "#fefce8" },
            { label: "Total Services", value: publicServices.length, color: "#3b82f6", bg: "#eff6ff" },
          ].map(s => (
            <div key={s.label} style={{ background: s.bg, borderRadius: "10px", padding: "20px", textAlign: "center" }}>
              <div style={{ fontSize: "32px", fontWeight: 700, color: s.color }}>{s.value}</div>
              <div style={{ fontSize: "13px", color: "#666" }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
