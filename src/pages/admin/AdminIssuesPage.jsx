import { useState } from "react";
import { useApp } from "../../context/AppContext.jsx";

const statusOptions = ["Open", "In Progress", "Resolved"];
const statusColors = { Open: "#dc2626", "In Progress": "#d97706", Resolved: "#16a34a" };
const statusBg = { Open: "#fee2e2", "In Progress": "#fef9c3", Resolved: "#dcfce7" };
const statusDot = { Open: "#ef4444", "In Progress": "#f59e0b", Resolved: "#22c55e" };

const priorityColors = { low: "#16a34a", medium: "#d97706", high: "#dc2626", critical: "#9333ea" };
const priorityBg = { low: "#dcfce7", medium: "#fef9c3", high: "#fee2e2", critical: "#f3e8ff" };

export default function AdminIssuesPage() {
  const { issues, setIssues } = useApp();
  const [openDropdown, setOpenDropdown] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  // Map status to label
  const getStatusLabel = (status) => {
    if (status === "open") return "Open";
    if (status === "in-progress") return "In Progress";
    if (status === "resolved") return "Resolved";
    return status;
  };

  const updateStatus = (id, newLabel) => {
    const statusMap = { "Open": "open", "In Progress": "in-progress", "Resolved": "resolved" };
    setIssues(issues.map(i => i.id === id ? { ...i, status: statusMap[newLabel] } : i));
    setOpenDropdown(null);
  };

  const deleteIssue = (id) => {
    setIssues(issues.filter(i => i.id !== id));
    setDeleteConfirm(null);
  };

  return (
    <div style={{ padding: "32px 40px", fontFamily: "'Segoe UI', system-ui, sans-serif" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "6px" }}>
        <span style={{ fontSize: "28px", color: "#7c3aed" }}>⚠</span>
        <h1 style={{ fontSize: "28px", fontWeight: 700, color: "#111", margin: 0 }}>Manage Issues</h1>
      </div>
      <p style={{ color: "#888", fontSize: "14px", marginBottom: "28px" }}>Review and update reported issues</p>

      {issues.length === 0 && (
        <div style={{ textAlign: "center", padding: "60px", background: "#fff", borderRadius: "12px", border: "1px solid #e5e7eb", color: "#888" }}>
          No issues to display.
        </div>
      )}

      <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
        {issues.map(issue => {
          const statusLabel = getStatusLabel(issue.status);
          const pc = priorityColors[issue.priority] || "#555";
          const pb = priorityBg[issue.priority] || "#f3f4f6";
          return (
            <div key={issue.id} style={{ background: "#fff", borderRadius: "12px", padding: "22px 28px", border: "1px solid #e5e7eb" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "6px" }}>
                    <h3 style={{ fontSize: "17px", fontWeight: 700, margin: 0, color: "#111" }}>{issue.title}</h3>
                    <span style={{
                      padding: "2px 10px", borderRadius: "20px", fontSize: "11px", fontWeight: 700,
                      background: pb, color: pc, textTransform: "uppercase",
                    }}>{issue.priority}</span>
                  </div>
                  <p style={{ fontSize: "13px", color: "#888", margin: "0 0 10px" }}>{issue.description}</p>
                  <div style={{ display: "flex", gap: "16px", flexWrap: "wrap", fontSize: "13px", color: "#666" }}>
                    <span>📍 {issue.location}</span>
                    <span>📅 {issue.date}</span>
                    <span>👤 {issue.reporter}</span>
                    <span style={{ padding: "1px 8px", borderRadius: "4px", background: "#f3f4f6", color: "#555" }}>{issue.category}</span>
                  </div>
                </div>

                {/* Status + Delete */}
                <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginLeft: "24px", minWidth: "160px", alignItems: "flex-end" }}>
                  <div style={{ width: "100%" }}>
                    <div style={{ fontSize: "12px", color: "#888", marginBottom: "5px", fontWeight: 500 }}>Status</div>
                    <div style={{ position: "relative" }}>
                      <button
                        onClick={() => setOpenDropdown(openDropdown === issue.id ? null : issue.id)}
                        style={{
                          width: "100%", padding: "8px 12px", borderRadius: "8px",
                          border: "1px solid #e5e7eb", background: statusBg[statusLabel] || "#f9fafb",
                          fontSize: "13px", cursor: "pointer", display: "flex", justifyContent: "space-between",
                          alignItems: "center", fontWeight: 600, color: statusColors[statusLabel] || "#111",
                        }}
                      >
                        <span style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                          <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: statusDot[statusLabel] }} />
                          {statusLabel}
                        </span>
                        <span style={{ fontSize: "11px" }}>▾</span>
                      </button>
                      {openDropdown === issue.id && (
                        <div style={{
                          position: "absolute", top: "100%", right: 0, zIndex: 10,
                          background: "#fff", border: "1px solid #e5e7eb", borderRadius: "8px",
                          boxShadow: "0 4px 16px rgba(0,0,0,0.1)", marginTop: "4px", minWidth: "150px",
                        }}>
                          {statusOptions.map(opt => (
                            <div key={opt} onClick={() => updateStatus(issue.id, opt)} style={{
                              padding: "9px 14px", cursor: "pointer", fontSize: "13px",
                              display: "flex", alignItems: "center", gap: "8px",
                              color: statusColors[opt],
                            }}
                              onMouseEnter={e => e.currentTarget.style.background = "#f9fafb"}
                              onMouseLeave={e => e.currentTarget.style.background = "#fff"}
                            >
                              <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: statusDot[opt] }} />
                              {opt}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {deleteConfirm === issue.id ? (
                    <div style={{ display: "flex", gap: "8px" }}>
                      <button onClick={() => setDeleteConfirm(null)} style={{ padding: "7px 12px", borderRadius: "6px", border: "1px solid #e5e7eb", background: "#fff", cursor: "pointer", fontSize: "12px" }}>Cancel</button>
                      <button onClick={() => deleteIssue(issue.id)} style={{ padding: "7px 12px", borderRadius: "6px", border: "none", background: "#dc2626", color: "#fff", cursor: "pointer", fontSize: "12px", fontWeight: 600 }}>Confirm</button>
                    </div>
                  ) : (
                    <button onClick={() => setDeleteConfirm(issue.id)} style={{
                      padding: "8px 16px", borderRadius: "8px", border: "none",
                      background: "#dc2626", color: "#fff", cursor: "pointer",
                      fontSize: "13px", fontWeight: 600, display: "flex", alignItems: "center", gap: "6px", width: "100%", justifyContent: "center",
                    }}>
                      🗑 Delete
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
