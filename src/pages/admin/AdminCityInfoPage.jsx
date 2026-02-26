import { useState } from "react";
import { cityInfo } from "../../data/cityData.jsx";

export default function AdminCityInfoPage() {
  const [editing, setEditing] = useState(false);
  const [saved, setSaved] = useState(false);
  const [form, setForm] = useState({
    name: cityInfo.name,
    mayor: cityInfo.mayor,
    population: "2500000",
    area: "1,250 km²",
    established: String(cityInfo.established),
    description: cityInfo.tagline,
  });
  const [savedForm, setSavedForm] = useState({ ...form });

  const handleSave = () => {
    setSavedForm({ ...form });
    setEditing(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div style={{ padding: "32px 40px", fontFamily: "'Segoe UI', system-ui, sans-serif" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "6px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <span style={{ fontSize: "28px", color: "#7c3aed" }}>🏙</span>
          <h1 style={{ fontSize: "28px", fontWeight: 700, color: "#111", margin: 0 }}>Manage City Information</h1>
        </div>
        {!editing && (
          <button onClick={() => setEditing(true)} style={{
            padding: "10px 20px", borderRadius: "10px", background: "#7c3aed", color: "#fff",
            border: "none", fontWeight: 600, fontSize: "14px", cursor: "pointer",
            transition: "background 0.15s",
          }}
            onMouseEnter={e => e.currentTarget.style.background = "#6d28d9"}
            onMouseLeave={e => e.currentTarget.style.background = "#7c3aed"}
          >
            ✏️ Edit Information
          </button>
        )}
      </div>
      <p style={{ color: "#888", fontSize: "14px", marginBottom: "28px" }}>Update and maintain city details and information</p>

      {saved && (
        <div style={{ background: "#f0fdf4", border: "1px solid #86efac", borderRadius: "10px", padding: "12px 16px", marginBottom: "20px", color: "#16a34a", fontSize: "14px" }}>
          ✓ City information saved successfully!
        </div>
      )}

      {/* Form Card */}
      <div style={{ background: "#fff", borderRadius: "12px", border: "1px solid #e5e7eb", padding: "28px", marginBottom: "24px" }}>
        <h3 style={{ fontSize: "16px", fontWeight: 700, margin: "0 0 4px", color: "#111" }}>City Details</h3>
        <p style={{ fontSize: "13px", color: "#888", margin: "0 0 24px" }}>Manage essential information about {savedForm.name}</p>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "16px" }}>
          <div>
            <label style={{ display: "block", fontSize: "13px", fontWeight: 600, color: "#374151", marginBottom: "6px" }}>City Name *</label>
            <input value={editing ? form.name : savedForm.name} onChange={e => setForm({ ...form, name: e.target.value })}
              readOnly={!editing}
              style={{ width: "100%", padding: "10px 14px", borderRadius: "8px", border: editing ? "1px solid #7c3aed" : "1px solid #e5e7eb", fontSize: "14px", background: editing ? "#fff" : "#f9fafb", outline: "none", boxSizing: "border-box", color: editing ? "#111" : "#555" }}
            />
          </div>
          <div>
            <label style={{ display: "block", fontSize: "13px", fontWeight: 600, color: "#374151", marginBottom: "6px" }}>Mayor *</label>
            <input value={editing ? form.mayor : savedForm.mayor} onChange={e => setForm({ ...form, mayor: e.target.value })}
              readOnly={!editing}
              style={{ width: "100%", padding: "10px 14px", borderRadius: "8px", border: editing ? "1px solid #7c3aed" : "1px solid #e5e7eb", fontSize: "14px", background: editing ? "#fff" : "#f9fafb", outline: "none", boxSizing: "border-box", color: editing ? "#111" : "#555" }}
            />
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "16px", marginBottom: "16px" }}>
          <div>
            <label style={{ display: "block", fontSize: "13px", fontWeight: 600, color: "#374151", marginBottom: "6px" }}>Population *</label>
            <input value={editing ? form.population : savedForm.population} onChange={e => setForm({ ...form, population: e.target.value })}
              readOnly={!editing}
              style={{ width: "100%", padding: "10px 14px", borderRadius: "8px", border: editing ? "1px solid #7c3aed" : "1px solid #e5e7eb", fontSize: "14px", background: editing ? "#fff" : "#f9fafb", outline: "none", boxSizing: "border-box", color: editing ? "#111" : "#555" }}
            />
          </div>
          <div>
            <label style={{ display: "block", fontSize: "13px", fontWeight: 600, color: "#374151", marginBottom: "6px" }}>Area *</label>
            <input value={editing ? form.area : savedForm.area} onChange={e => setForm({ ...form, area: e.target.value })}
              readOnly={!editing}
              style={{ width: "100%", padding: "10px 14px", borderRadius: "8px", border: editing ? "1px solid #7c3aed" : "1px solid #e5e7eb", fontSize: "14px", background: editing ? "#fff" : "#f9fafb", outline: "none", boxSizing: "border-box", color: editing ? "#111" : "#555" }}
            />
          </div>
          <div>
            <label style={{ display: "block", fontSize: "13px", fontWeight: 600, color: "#374151", marginBottom: "6px" }}>Established Year *</label>
            <input value={editing ? form.established : savedForm.established} onChange={e => setForm({ ...form, established: e.target.value })}
              readOnly={!editing}
              style={{ width: "100%", padding: "10px 14px", borderRadius: "8px", border: editing ? "1px solid #7c3aed" : "1px solid #e5e7eb", fontSize: "14px", background: editing ? "#fff" : "#f9fafb", outline: "none", boxSizing: "border-box", color: editing ? "#111" : "#555" }}
            />
          </div>
        </div>

        <div style={{ marginBottom: editing ? "20px" : "0" }}>
          <label style={{ display: "block", fontSize: "13px", fontWeight: 600, color: "#374151", marginBottom: "6px" }}>City Description *</label>
          <textarea value={editing ? form.description : savedForm.description} onChange={e => setForm({ ...form, description: e.target.value })}
            readOnly={!editing} rows={3}
            style={{ width: "100%", padding: "10px 14px", borderRadius: "8px", border: editing ? "1px solid #7c3aed" : "1px solid #e5e7eb", fontSize: "14px", background: editing ? "#fff" : "#f9fafb", outline: "none", boxSizing: "border-box", resize: "vertical", color: editing ? "#111" : "#555" }}
          />
        </div>

        {editing && (
          <div style={{ display: "flex", justifyContent: "flex-end", gap: "12px" }}>
            <button onClick={() => { setEditing(false); setForm({ ...savedForm }); }} style={{
              padding: "10px 20px", borderRadius: "8px", border: "1px solid #e5e7eb",
              background: "#fff", cursor: "pointer", fontSize: "14px", color: "#555",
              display: "flex", alignItems: "center", gap: "6px",
            }}>
              ✕ Cancel
            </button>
            <button onClick={handleSave} style={{
              padding: "10px 24px", borderRadius: "8px", background: "#7c3aed",
              color: "#fff", border: "none", fontWeight: 600, fontSize: "14px", cursor: "pointer",
              display: "flex", alignItems: "center", gap: "6px",
            }}>
              💾 Save Changes
            </button>
          </div>
        )}
      </div>

      {/* Summary Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "16px" }}>
        {[
          { label: "Current Population", value: parseInt(savedForm.population).toLocaleString() },
          { label: "Total Area", value: savedForm.area },
          { label: "Founded", value: savedForm.established },
        ].map(s => (
          <div key={s.label} style={{ background: "#fff", borderRadius: "12px", border: "1px solid #e5e7eb", padding: "24px" }}>
            <div style={{ fontSize: "13px", color: "#888", marginBottom: "8px" }}>{s.label}</div>
            <div style={{ fontSize: "26px", fontWeight: 700, color: "#111" }}>{s.value}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
