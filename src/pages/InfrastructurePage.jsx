import { useState } from "react";
import { infrastructure } from "../data/cityData.jsx";

const types = ["All Types", "Roads", "Bridges", "Buildings", "Parks", "Facilities"];
const statuses = ["All Statuses", "Good", "Fair", "Poor", "Under Construction"];

const statusColors = {
  good: { bg: "#dcfce7", text: "#16a34a" },
  fair: { bg: "#fef9c3", text: "#ca8a04" },
  poor: { bg: "#fee2e2", text: "#dc2626" },
  "under construction": { bg: "#dbeafe", text: "#2563eb" },
};

export default function InfrastructurePage() {
  const [search, setSearch] = useState("");
  const [type, setType] = useState("All Types");
  const [status, setStatus] = useState("All Statuses");
  const [showTypeDropdown, setShowTypeDropdown] = useState(false);
  const [showStatusDropdown, setShowStatusDropdown] = useState(false);

  const filtered = infrastructure.filter(i => {
    const matchSearch = i.name.toLowerCase().includes(search.toLowerCase());
    const matchType = type === "All Types" || i.type === type.slice(0, -1); // remove plural s
    const matchStatus = status === "All Statuses" || i.status === status.toLowerCase();
    return matchSearch && matchType && matchStatus;
  });

  const good = infrastructure.filter(i => i.status === "good").length;
  const fair = infrastructure.filter(i => i.status === "fair").length;
  const poor = infrastructure.filter(i => i.status === "poor").length;

  const typeIcons = { Bridge: "🌉", Park: "🌳", Road: "🛣", Building: "🏛" };

  return (
    <div style={{ padding: "32px 40px", fontFamily: "'Segoe UI', system-ui, sans-serif" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "6px" }}>
        <span style={{ fontSize: "28px" }}>🏗</span>
        <h1 style={{ fontSize: "28px", fontWeight: 700, color: "#111", margin: 0 }}>Infrastructure</h1>
      </div>
      <p style={{ color: "#888", fontSize: "14px", marginBottom: "28px" }}>Monitor city infrastructure status and maintenance information</p>

      {/* Filters */}
      <div style={{
        background: "#fff", borderRadius: "12px", padding: "20px",
        border: "1px solid #e5e7eb", marginBottom: "24px",
        display: "flex", gap: "16px",
      }}>
        <div style={{ flex: 1, position: "relative" }}>
          <span style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)", color: "#888" }}>🔍</span>
          <input type="text" placeholder="Search infrastructure..." value={search}
            onChange={e => setSearch(e.target.value)}
            style={{ width: "100%", padding: "10px 12px 10px 36px", borderRadius: "8px", border: "1px solid #e5e7eb", fontSize: "14px", outline: "none", background: "#f9fafb", boxSizing: "border-box" }}
          />
        </div>
        {/* Type Dropdown */}
        <div style={{ position: "relative", minWidth: "180px" }}>
          <button onClick={() => { setShowTypeDropdown(!showTypeDropdown); setShowStatusDropdown(false); }} style={{
            width: "100%", padding: "10px 16px", borderRadius: "8px", border: "1px solid #e5e7eb",
            background: "#f9fafb", fontSize: "14px", cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center",
          }}>
            {type} <span>▾</span>
          </button>
          {showTypeDropdown && (
            <div style={{ position: "absolute", top: "100%", left: 0, right: 0, zIndex: 10, background: "#fff", border: "1px solid #e5e7eb", borderRadius: "8px", boxShadow: "0 4px 16px rgba(0,0,0,0.1)", marginTop: "4px" }}>
              {types.map(t => (
                <div key={t} onClick={() => { setType(t); setShowTypeDropdown(false); }} style={{ padding: "10px 16px", cursor: "pointer", fontSize: "14px", display: "flex", justifyContent: "space-between", background: type === t ? "#f9fafb" : "#fff" }}
                  onMouseEnter={e => e.currentTarget.style.background = "#f3f4f6"}
                  onMouseLeave={e => e.currentTarget.style.background = type === t ? "#f9fafb" : "#fff"}
                >
                  {t} {type === t && <span>✓</span>}
                </div>
              ))}
            </div>
          )}
        </div>
        {/* Status Dropdown */}
        <div style={{ position: "relative", minWidth: "180px" }}>
          <button onClick={() => { setShowStatusDropdown(!showStatusDropdown); setShowTypeDropdown(false); }} style={{
            width: "100%", padding: "10px 16px", borderRadius: "8px", border: "1px solid #e5e7eb",
            background: "#f9fafb", fontSize: "14px", cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center",
          }}>
            {status} <span>▾</span>
          </button>
          {showStatusDropdown && (
            <div style={{ position: "absolute", top: "100%", left: 0, right: 0, zIndex: 10, background: "#fff", border: "1px solid #e5e7eb", borderRadius: "8px", boxShadow: "0 4px 16px rgba(0,0,0,0.1)", marginTop: "4px" }}>
              {statuses.map(s => (
                <div key={s} onClick={() => { setStatus(s); setShowStatusDropdown(false); }} style={{ padding: "10px 16px", cursor: "pointer", fontSize: "14px", display: "flex", justifyContent: "space-between", background: status === s ? "#f9fafb" : "#fff" }}
                  onMouseEnter={e => e.currentTarget.style.background = "#f3f4f6"}
                  onMouseLeave={e => e.currentTarget.style.background = status === s ? "#f9fafb" : "#fff"}
                >
                  {s} {status === s && <span>✓</span>}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* List */}
      <div style={{ display: "flex", flexDirection: "column", gap: "16px", marginBottom: "24px" }}>
        {filtered.map(item => {
          const sc = statusColors[item.status] || { bg: "#f3f4f6", text: "#555" };
          return (
            <div key={item.id} style={{ background: "#fff", borderRadius: "12px", padding: "24px", border: "1px solid #e5e7eb" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "16px" }}>
                <div style={{ display: "flex", gap: "14px" }}>
                  <div style={{ width: "44px", height: "44px", borderRadius: "10px", background: "#f0f4ff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "22px" }}>
                    {typeIcons[item.type] || "🏗"}
                  </div>
                  <div>
                    <h3 style={{ fontSize: "17px", fontWeight: 700, margin: "0 0 4px", color: "#111" }}>{item.name}</h3>
                    <p style={{ fontSize: "13px", color: "#888", margin: 0 }}>{item.description}</p>
                  </div>
                </div>
                <span style={{ padding: "4px 12px", borderRadius: "20px", fontSize: "12px", fontWeight: 600, background: sc.bg, color: sc.text }}>
                  {item.status}
                </span>
              </div>
              <div style={{ display: "flex", gap: "32px" }}>
                <div>
                  <div style={{ fontSize: "12px", color: "#888", marginBottom: "2px" }}>📍 Location</div>
                  <div style={{ fontSize: "14px", fontWeight: 600, color: "#111" }}>{item.location}</div>
                </div>
                {item.lastInspection && (
                  <div>
                    <div style={{ fontSize: "12px", color: "#888", marginBottom: "2px" }}>📅 Last Inspection</div>
                    <div style={{ fontSize: "14px", fontWeight: 600, color: "#111" }}>{item.lastInspection}</div>
                  </div>
                )}
                <div>
                  <div style={{ fontSize: "12px", color: "#888", marginBottom: "2px" }}>🔧 Type</div>
                  <div style={{ fontSize: "14px", fontWeight: 600, color: "#111" }}>{item.type}</div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Summary */}
      <div style={{ background: "#fff", borderRadius: "12px", border: "1px solid #e5e7eb", padding: "24px" }}>
        <h3 style={{ fontSize: "16px", fontWeight: 700, margin: "0 0 16px" }}>Infrastructure Status Summary</h3>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "16px" }}>
          {[
            { label: "Good Condition", value: good, color: "#16a34a", bg: "#f0fdf4" },
            { label: "Fair Condition", value: fair, color: "#ca8a04", bg: "#fefce8" },
            { label: "Needs Attention", value: poor, color: "#dc2626", bg: "#fef2f2" },
            { label: "In Progress", value: 0, color: "#3b82f6", bg: "#eff6ff" },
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
