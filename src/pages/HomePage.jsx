import { useApp } from "../context/AppContext.jsx";

export default function HomePage() {
  const { setCurrentPage } = useApp();

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #f0f4ff 0%, #faf5ff 50%, #f0fdf4 100%)",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      padding: "40px 20px",
      fontFamily: "'Segoe UI', system-ui, sans-serif",
    }}>
      <div style={{ textAlign: "center", marginBottom: "48px" }}>
        <div style={{ fontSize: "56px", marginBottom: "16px" }}>🏙</div>
        <h1 style={{ fontSize: "42px", fontWeight: 800, color: "#111", margin: "0 0 12px" }}>Smart City Portal</h1>
        <p style={{ fontSize: "16px", color: "#666", maxWidth: "480px", lineHeight: 1.6 }}>
          Manage and access city services, infrastructure, and amenities with our comprehensive platform
        </p>
      </div>

      <div style={{ display: "flex", gap: "24px", maxWidth: "900px", width: "100%" }}>
        {/* Citizen Card */}
        <div style={{
          flex: 1, background: "#fff", borderRadius: "16px", padding: "36px",
          border: "1px solid #e5e7eb", boxShadow: "0 4px 24px rgba(0,0,0,0.06)",
        }}>
          <div style={{ textAlign: "center", marginBottom: "24px" }}>
            <div style={{
              width: "72px", height: "72px", borderRadius: "50%",
              background: "#dbeafe", display: "flex", alignItems: "center",
              justifyContent: "center", fontSize: "28px", margin: "0 auto 16px",
            }}>👤</div>
            <h2 style={{ fontSize: "22px", fontWeight: 700, margin: "0 0 8px", color: "#111" }}>Citizen Access</h2>
            <p style={{ color: "#888", fontSize: "14px", margin: 0 }}>Access city information and services</p>
          </div>

          <ul style={{ listStyle: "none", padding: 0, margin: "0 0 28px", display: "flex", flexDirection: "column", gap: "10px" }}>
            {["View city information and details", "Access public services directory", "Report issues and problems", "Provide feedback on amenities", "Explore city amenities"].map(item => (
              <li key={item} style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "14px", color: "#444" }}>
                <span style={{ color: "#3b82f6", fontWeight: 700 }}>→</span> {item}
              </li>
            ))}
          </ul>

          <button onClick={() => setCurrentPage("citizen-login")} style={{
            width: "100%", padding: "14px", borderRadius: "10px",
            background: "#111", color: "#fff", border: "none",
            fontWeight: 600, fontSize: "15px", cursor: "pointer",
            display: "flex", alignItems: "center", justifyContent: "center", gap: "8px",
            transition: "background 0.15s",
          }}
            onMouseEnter={e => e.currentTarget.style.background = "#333"}
            onMouseLeave={e => e.currentTarget.style.background = "#111"}
          >
            👤 Login as Citizen
          </button>
        </div>

        {/* Admin Card */}
        <div style={{
          flex: 1, background: "#fff", borderRadius: "16px", padding: "36px",
          border: "1px solid #e5e7eb", boxShadow: "0 4px 24px rgba(0,0,0,0.06)",
        }}>
          <div style={{ textAlign: "center", marginBottom: "24px" }}>
            <div style={{
              width: "72px", height: "72px", borderRadius: "50%",
              background: "#f3e8ff", display: "flex", alignItems: "center",
              justifyContent: "center", fontSize: "28px", margin: "0 auto 16px",
            }}>🛡</div>
            <h2 style={{ fontSize: "22px", fontWeight: 700, margin: "0 0 8px", color: "#111" }}>Admin Portal</h2>
            <p style={{ color: "#888", fontSize: "14px", margin: 0 }}>Manage city resources and services</p>
          </div>

          <ul style={{ listStyle: "none", padding: 0, margin: "0 0 28px", display: "flex", flexDirection: "column", gap: "10px" }}>
            {["Manage city information", "Update public services status", "Monitor infrastructure data", "Review and manage issues", "Access analytics dashboard"].map(item => (
              <li key={item} style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "14px", color: "#444" }}>
                <span style={{ color: "#9333ea", fontWeight: 700 }}>→</span> {item}
              </li>
            ))}
          </ul>

          <button onClick={() => setCurrentPage("admin-login")} style={{
            width: "100%", padding: "14px", borderRadius: "10px",
            background: "#9333ea", color: "#fff", border: "none",
            fontWeight: 600, fontSize: "15px", cursor: "pointer",
            display: "flex", alignItems: "center", justifyContent: "center", gap: "8px",
            transition: "background 0.15s",
          }}
            onMouseEnter={e => e.currentTarget.style.background = "#7c3aed"}
            onMouseLeave={e => e.currentTarget.style.background = "#9333ea"}
          >
            🛡 Login as Admin
          </button>
        </div>
      </div>
    </div>
  );
}
