import { useState } from "react";
import { useApp } from "../context/AppContext.jsx";

const issueCategories = ["Infrastructure", "Utilities", "Parks", "Transportation", "Safety", "Other"];
const priorities = ["Low", "Medium", "High", "Critical"];

const statusColors = {
  open: { bg: "#fee2e2", text: "#dc2626" },
  "in-progress": { bg: "#fef9c3", text: "#ca8a04" },
  resolved: { bg: "#dcfce7", text: "#16a34a" },
};
const priorityColors = {
  low: { bg: "#f0fdf4", text: "#16a34a" },
  medium: { bg: "#fef9c3", text: "#ca8a04" },
  high: { bg: "#fee2e2", text: "#dc2626" },
  critical: { bg: "#fdf2f8", text: "#9333ea" },
};

export default function ReportIssuePage() {
  const { issues, addIssue } = useApp();
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title: "", category: "", description: "", location: "", priority: "Medium" });
  const [success, setSuccess] = useState(false);

  const handleSubmit = () => {
    if (!form.title || !form.category || !form.description || !form.location) return;
    addIssue({ ...form, priority: form.priority.toLowerCase() });
    setForm({ title: "", category: "", description: "", location: "", priority: "Medium" });
    setShowForm(false);
    setSuccess(true);
    setTimeout(() => setSuccess(false), 3000);
  };

  const openCount = issues.filter(i => i.status === "open").length;
  const inProgressCount = issues.filter(i => i.status === "in-progress").length;
  const resolvedCount = issues.filter(i => i.status === "resolved").length;

  return (
    <div style={{ padding: "32px 40px", fontFamily: "'Segoe UI', system-ui, sans-serif" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "6px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <span style={{ fontSize: "28px", color: "#f97316" }}>⚠</span>
          <h1 style={{ fontSize: "28px", fontWeight: 700, color: "#111", margin: 0 }}>Report Issue</h1>
        </div>
        <button onClick={() => setShowForm(!showForm)} style={{
          padding: "10px 18px", borderRadius: "10px", background: "#111", color: "#fff",
          border: "none", fontWeight: 600, fontSize: "14px", cursor: "pointer",
          display: "flex", alignItems: "center", gap: "6px",
        }}>
          + New Issue
        </button>
      </div>
      <p style={{ color: "#888", fontSize: "14px", marginBottom: "28px" }}>Report problems with public services, infrastructure, or city amenities</p>

      {success && (
        <div style={{ background: "#f0fdf4", border: "1px solid #86efac", borderRadius: "10px", padding: "12px 16px", marginBottom: "20px", color: "#16a34a", fontSize: "14px" }}>
          ✓ Issue reported successfully!
        </div>
      )}

      {/* Form */}
      {showForm && (
        <div style={{ background: "#fff", borderRadius: "12px", border: "1px solid #e5e7eb", padding: "28px", marginBottom: "28px" }}>
          <h3 style={{ fontSize: "17px", fontWeight: 700, margin: "0 0 4px", color: "#111" }}>Report a New Issue</h3>
          <p style={{ fontSize: "13px", color: "#888", margin: "0 0 24px" }}>Provide detailed information to help us address your concern</p>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "16px" }}>
            <div>
              <label style={{ display: "block", fontSize: "13px", fontWeight: 600, color: "#374151", marginBottom: "6px" }}>Issue Title *</label>
              <input value={form.title} onChange={e => setForm({ ...form, title: e.target.value })}
                placeholder="Brief description of the issue"
                style={{ width: "100%", padding: "10px 14px", borderRadius: "8px", border: "1px solid #e5e7eb", fontSize: "14px", outline: "none", background: "#f9fafb", boxSizing: "border-box" }}
              />
            </div>
            <div>
              <label style={{ display: "block", fontSize: "13px", fontWeight: 600, color: "#374151", marginBottom: "6px" }}>Category *</label>
              <select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}
                style={{ width: "100%", padding: "10px 14px", borderRadius: "8px", border: "1px solid #e5e7eb", fontSize: "14px", outline: "none", background: "#f9fafb", boxSizing: "border-box" }}
              >
                <option value="">Select category</option>
                {issueCategories.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
          </div>

          <div style={{ marginBottom: "16px" }}>
            <label style={{ display: "block", fontSize: "13px", fontWeight: 600, color: "#374151", marginBottom: "6px" }}>Description *</label>
            <textarea value={form.description} onChange={e => setForm({ ...form, description: e.target.value })}
              placeholder="Provide detailed information about the issue..."
              rows={4}
              style={{ width: "100%", padding: "10px 14px", borderRadius: "8px", border: "1px solid #e5e7eb", fontSize: "14px", outline: "none", background: "#f9fafb", boxSizing: "border-box", resize: "vertical" }}
            />
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "24px" }}>
            <div>
              <label style={{ display: "block", fontSize: "13px", fontWeight: 600, color: "#374151", marginBottom: "6px" }}>Location *</label>
              <input value={form.location} onChange={e => setForm({ ...form, location: e.target.value })}
                placeholder="Street address or landmark"
                style={{ width: "100%", padding: "10px 14px", borderRadius: "8px", border: "1px solid #e5e7eb", fontSize: "14px", outline: "none", background: "#f9fafb", boxSizing: "border-box" }}
              />
            </div>
            <div>
              <label style={{ display: "block", fontSize: "13px", fontWeight: 600, color: "#374151", marginBottom: "6px" }}>Priority</label>
              <select value={form.priority} onChange={e => setForm({ ...form, priority: e.target.value })}
                style={{ width: "100%", padding: "10px 14px", borderRadius: "8px", border: "1px solid #e5e7eb", fontSize: "14px", outline: "none", background: "#f9fafb", boxSizing: "border-box" }}
              >
                {priorities.map(p => <option key={p} value={p}>{p}</option>)}
              </select>
            </div>
          </div>

          <div style={{ display: "flex", justifyContent: "flex-end", gap: "12px" }}>
            <button onClick={() => setShowForm(false)} style={{ padding: "10px 20px", borderRadius: "8px", border: "1px solid #e5e7eb", background: "transparent", cursor: "pointer", fontSize: "14px", color: "#555" }}>
              Cancel
            </button>
            <button onClick={handleSubmit} style={{ padding: "10px 24px", borderRadius: "8px", background: "#111", color: "#fff", border: "none", fontWeight: 600, fontSize: "14px", cursor: "pointer" }}>
              Submit Issue
            </button>
          </div>
        </div>
      )}

      {/* Issues list */}
      <h2 style={{ fontSize: "18px", fontWeight: 700, color: "#111", marginBottom: "16px" }}>Reported Issues</h2>
      <div style={{ display: "flex", flexDirection: "column", gap: "16px", marginBottom: "28px" }}>
        {issues.map(issue => {
          const sc = statusColors[issue.status] || { bg: "#f3f4f6", text: "#555" };
          const pc = priorityColors[issue.priority] || { bg: "#f3f4f6", text: "#555" };
          return (
            <div key={issue.id} style={{ background: "#fff", borderRadius: "12px", border: "1px solid #e5e7eb", padding: "20px" }}>
              <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: "10px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <span style={{ fontSize: "20px", color: "#f97316" }}>⚠</span>
                  <h3 style={{ fontSize: "16px", fontWeight: 700, margin: 0, color: "#111" }}>{issue.title}</h3>
                  <span style={{ padding: "3px 10px", borderRadius: "20px", fontSize: "12px", fontWeight: 600, background: sc.bg, color: sc.text }}>{issue.status}</span>
                  <span style={{ padding: "3px 10px", borderRadius: "20px", fontSize: "12px", fontWeight: 600, background: pc.bg, color: pc.text }}>{issue.priority}</span>
                </div>
              </div>
              <p style={{ fontSize: "13px", color: "#666", margin: "0 0 12px" }}>{issue.description}</p>
              <div style={{ display: "flex", gap: "24px", fontSize: "13px", color: "#888", marginBottom: "10px" }}>
                <span>📍 {issue.location}</span>
                <span>📅 {issue.date}</span>
                <span>Reported by: <strong style={{ color: "#111" }}>{issue.reporter}</strong></span>
              </div>
              <span style={{ display: "inline-block", padding: "3px 10px", borderRadius: "6px", fontSize: "12px", background: "#f3f4f6", color: "#555" }}>
                {issue.category}
              </span>
            </div>
          );
        })}
      </div>

      {/* Summary */}
      <div style={{ background: "#fff", borderRadius: "12px", border: "1px solid #e5e7eb", padding: "24px" }}>
        <h3 style={{ fontSize: "16px", fontWeight: 700, margin: "0 0 16px" }}>Issue Status Summary</h3>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "16px" }}>
          {[
            { label: "Open", value: openCount, color: "#dc2626", bg: "#fef2f2" },
            { label: "In Progress", value: inProgressCount, color: "#ca8a04", bg: "#fefce8" },
            { label: "Resolved", value: resolvedCount, color: "#16a34a", bg: "#f0fdf4" },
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
