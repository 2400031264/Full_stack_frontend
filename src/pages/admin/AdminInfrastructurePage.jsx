import { useState } from "react";
import { infrastructure } from "../../data/cityData.jsx";

const conditionOptions = ["Good", "Fair", "Poor", "Under Construction"];
const conditionIcons = { Good: "✅", Fair: "⚠️", Poor: "❌", "Under Construction": "🔧" };
const conditionColors = { Good: "#16a34a", Fair: "#d97706", Poor: "#dc2626", "Under Construction": "#3b82f6" };
const conditionBg = { Good: "#dcfce7", Fair: "#fef9c3", Poor: "#fee2e2", "Under Construction": "#dbeafe" };

const typeIcons = { Bridge: "🌉", Park: "🌳", Road: "🛣", Building: "🏛" };

export default function AdminInfrastructurePage() {
  const [items, setItems] = useState(
    infrastructure.map(i => ({
      ...i,
      conditionLabel: i.status === "good" ? "Good" : i.status === "fair" ? "Fair" : "Poor",
    }))
  );
  const [openDropdown, setOpenDropdown] = useState(null);
  const [saved, setSaved] = useState(null);

  const updateCondition = (id, newCond) => {
    setItems(items.map(i => i.id === id ? { ...i, conditionLabel: newCond } : i));
    setOpenDropdown(null);
    setSaved(id);
    setTimeout(() => setSaved(null), 2000);
  };

  return (
    <div style={{ padding: "32px 40px", fontFamily: "'Segoe UI', system-ui, sans-serif" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "6px" }}>
        <span style={{ fontSize: "28px", color: "#7c3aed" }}>🏗</span>
        <h1 style={{ fontSize: "28px", fontWeight: 700, color: "#111", margin: 0 }}>Manage Infrastructure</h1>
      </div>
      <p style={{ color: "#888", fontSize: "14px", marginBottom: "28px" }}>Monitor and update infrastructure status</p>

      <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
        {items.map(item => (
          <div key={item.id} style={{
            background: "#fff", borderRadius: "12px", padding: "22px 28px",
            border: "1px solid #e5e7eb",
            borderLeft: saved === item.id ? "3px solid #16a34a" : "1px solid #e5e7eb",
            transition: "border 0.3s",
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <h3 style={{ fontSize: "17px", fontWeight: 700, margin: "0 0 4px", color: "#111" }}>{item.name}</h3>
                <p style={{ fontSize: "13px", color: "#888", margin: "0 0 10px" }}>{item.description}</p>
                <div style={{ display: "flex", gap: "16px", alignItems: "center", flexWrap: "wrap" }}>
                  <span style={{ fontSize: "13px", color: "#666" }}>📍 {item.location}</span>
                  {item.lastInspection && (
                    <span style={{ fontSize: "13px", color: "#666" }}>📅 Last Inspection: {item.lastInspection}</span>
                  )}
                  <span style={{ padding: "2px 10px", borderRadius: "6px", fontSize: "12px", background: "#f3f4f6", color: "#555" }}>
                    {item.type}
                  </span>
                </div>
              </div>

              {/* Condition Dropdown */}
              <div style={{ minWidth: "180px" }}>
                <div style={{ fontSize: "12px", color: "#888", marginBottom: "6px", fontWeight: 500 }}>Condition</div>
                <div style={{ position: "relative" }}>
                  <button
                    onClick={() => setOpenDropdown(openDropdown === item.id ? null : item.id)}
                    style={{
                      width: "100%", padding: "9px 14px", borderRadius: "8px",
                      border: "1px solid #e5e7eb", background: conditionBg[item.conditionLabel] || "#f9fafb",
                      fontSize: "14px", cursor: "pointer", display: "flex", justifyContent: "space-between",
                      alignItems: "center", fontWeight: 500, color: conditionColors[item.conditionLabel] || "#111",
                    }}
                  >
                    <span style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                      {conditionIcons[item.conditionLabel]} {item.conditionLabel}
                    </span>
                    <span>▾</span>
                  </button>
                  {openDropdown === item.id && (
                    <div style={{
                      position: "absolute", top: "100%", left: 0, right: 0, zIndex: 10,
                      background: "#fff", border: "1px solid #e5e7eb", borderRadius: "8px",
                      boxShadow: "0 4px 16px rgba(0,0,0,0.1)", marginTop: "4px",
                    }}>
                      {conditionOptions.map(opt => (
                        <div key={opt} onClick={() => updateCondition(item.id, opt)} style={{
                          padding: "10px 14px", cursor: "pointer", fontSize: "14px",
                          display: "flex", alignItems: "center", gap: "8px",
                          color: conditionColors[opt],
                        }}
                          onMouseEnter={e => e.currentTarget.style.background = "#f9fafb"}
                          onMouseLeave={e => e.currentTarget.style.background = "#fff"}
                        >
                          {conditionIcons[opt]} {opt}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
