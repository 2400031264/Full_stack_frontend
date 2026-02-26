import { useState } from "react";
import { publicServices } from "../../data/cityData.jsx";

const statusOptions = ["Operational", "Under Maintenance", "Closed"];
const statusIcons = { Operational: "✅", "Under Maintenance": "⚠️", Closed: "❌" };
const statusColors = { Operational: "#16a34a", "Under Maintenance": "#d97706", Closed: "#dc2626" };
const statusBg = { Operational: "#dcfce7", "Under Maintenance": "#fef9c3", Closed: "#fee2e2" };

export default function AdminServicesPage() {
  const [services, setServices] = useState(
    publicServices.map(s => ({ ...s, statusLabel: s.status === "operational" ? "Operational" : "Operational" }))
  );
  const [openDropdown, setOpenDropdown] = useState(null);
  const [saved, setSaved] = useState(null);

  const updateStatus = (id, newStatus) => {
    setServices(services.map(s => s.id === id ? { ...s, statusLabel: newStatus } : s));
    setOpenDropdown(null);
    setSaved(id);
    setTimeout(() => setSaved(null), 2000);
  };

  const categoryIcons = { Healthcare: "🏥", Transportation: "🚌", Education: "🎓", Emergency: "🚒" };

  return (
    <div style={{ padding: "32px 40px", fontFamily: "'Segoe UI', system-ui, sans-serif" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "6px" }}>
        <span style={{ fontSize: "28px", color: "#7c3aed" }}>🏢</span>
        <h1 style={{ fontSize: "28px", fontWeight: 700, color: "#111", margin: 0 }}>Manage Public Services</h1>
      </div>
      <p style={{ color: "#888", fontSize: "14px", marginBottom: "28px" }}>Update service status and manage availability</p>

      <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
        {services.map(service => (
          <div key={service.id} style={{
            background: "#fff", borderRadius: "12px", padding: "22px 28px",
            border: "1px solid #e5e7eb",
            borderLeft: saved === service.id ? "3px solid #16a34a" : "1px solid #e5e7eb",
            transition: "border 0.3s",
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <h3 style={{ fontSize: "17px", fontWeight: 700, margin: "0 0 4px", color: "#111" }}>{service.name}</h3>
                <p style={{ fontSize: "13px", color: "#888", margin: "0 0 10px" }}>{service.description}</p>
                <div style={{ display: "flex", gap: "16px", alignItems: "center", flexWrap: "wrap" }}>
                  <span style={{ fontSize: "13px", color: "#666", display: "flex", alignItems: "center", gap: "4px" }}>
                    📞 {service.contact}
                  </span>
                  <span style={{ fontSize: "13px", color: "#666", display: "flex", alignItems: "center", gap: "4px" }}>
                    📍 {service.address}
                  </span>
                  <span style={{
                    padding: "2px 10px", borderRadius: "6px", fontSize: "12px",
                    background: "#f3f4f6", color: "#555", fontWeight: 500,
                  }}>{service.category}</span>
                </div>
              </div>

              {/* Status Dropdown */}
              <div style={{ minWidth: "180px" }}>
                <div style={{ fontSize: "12px", color: "#888", marginBottom: "6px", fontWeight: 500 }}>Status</div>
                <div style={{ position: "relative" }}>
                  <button
                    onClick={() => setOpenDropdown(openDropdown === service.id ? null : service.id)}
                    style={{
                      width: "100%", padding: "9px 14px", borderRadius: "8px",
                      border: "1px solid #e5e7eb", background: statusBg[service.statusLabel] || "#f9fafb",
                      fontSize: "14px", cursor: "pointer", display: "flex", justifyContent: "space-between",
                      alignItems: "center", fontWeight: 500, color: statusColors[service.statusLabel] || "#111",
                    }}
                  >
                    <span style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                      {statusIcons[service.statusLabel]} {service.statusLabel}
                    </span>
                    <span>▾</span>
                  </button>
                  {openDropdown === service.id && (
                    <div style={{
                      position: "absolute", top: "100%", left: 0, right: 0, zIndex: 10,
                      background: "#fff", border: "1px solid #e5e7eb", borderRadius: "8px",
                      boxShadow: "0 4px 16px rgba(0,0,0,0.1)", marginTop: "4px",
                    }}>
                      {statusOptions.map(opt => (
                        <div key={opt} onClick={() => updateStatus(service.id, opt)} style={{
                          padding: "10px 14px", cursor: "pointer", fontSize: "14px",
                          display: "flex", alignItems: "center", gap: "8px",
                          color: statusColors[opt],
                        }}
                          onMouseEnter={e => e.currentTarget.style.background = "#f9fafb"}
                          onMouseLeave={e => e.currentTarget.style.background = "#fff"}
                        >
                          {statusIcons[opt]} {opt}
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
