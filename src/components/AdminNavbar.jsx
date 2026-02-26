import { useApp } from "../context/AppContext.jsx";

const adminNavItems = [
  { id: "admin-dashboard", label: "Dashboard", icon: "⊞" },
  { id: "admin-city-info", label: "City Info", icon: "ⓘ" },
  { id: "admin-services", label: "Services", icon: "⊡" },
  { id: "admin-infrastructure", label: "Infrastructure", icon: "⊟" },
  { id: "admin-amenities", label: "Amenities", icon: "⌂" },
  { id: "admin-issues", label: "Issues", icon: "⚠" },
  { id: "admin-feedback", label: "Feedback", icon: "💬" },
  { id: "admin-analytics", label: "Analytics", icon: "📊" },
];

export default function AdminNavbar() {
  const { currentUser, currentPage, setCurrentPage, logout } = useApp();

  return (
    <nav style={{
      background: "linear-gradient(90deg, #6b21a8 0%, #7c3aed 100%)",
      padding: "0 24px",
      display: "flex",
      alignItems: "center",
      gap: "4px",
      height: "60px",
      position: "sticky",
      top: 0,
      zIndex: 100,
      boxShadow: "0 2px 12px rgba(109,40,217,0.3)",
    }}>
      {/* Logo */}
      <div style={{
        display: "flex", flexDirection: "column", alignItems: "flex-start",
        marginRight: "16px", cursor: "pointer", minWidth: "80px",
      }} onClick={() => setCurrentPage("admin-dashboard")}>
        <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
          <span style={{ fontSize: "18px" }}>🏙</span>
          <span style={{ fontWeight: 700, fontSize: "14px", color: "#fff", lineHeight: 1 }}>Smart City</span>
        </div>
        <span style={{ fontSize: "10px", color: "rgba(255,255,255,0.7)", marginLeft: "24px" }}>Admin Portal</span>
      </div>

      {/* Nav Items */}
      <div style={{ display: "flex", alignItems: "center", gap: "2px", flex: 1 }}>
        {adminNavItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setCurrentPage(item.id)}
            style={{
              padding: "6px 11px",
              borderRadius: "8px",
              border: currentPage === item.id ? "1px solid rgba(255,255,255,0.6)" : "1px solid transparent",
              background: currentPage === item.id ? "rgba(255,255,255,0.15)" : "transparent",
              color: "#fff",
              fontWeight: currentPage === item.id ? 600 : 400,
              cursor: "pointer",
              fontSize: "13px",
              whiteSpace: "nowrap",
              transition: "all 0.15s",
            }}
            onMouseEnter={e => { if (currentPage !== item.id) e.currentTarget.style.background = "rgba(255,255,255,0.1)"; }}
            onMouseLeave={e => { if (currentPage !== item.id) e.currentTarget.style.background = "transparent"; }}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* User + Logout */}
      <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
        <div style={{ textAlign: "right" }}>
          <div style={{ fontSize: "13px", fontWeight: 600, color: "#fff" }}>City Administrator</div>
          <div style={{ fontSize: "11px", color: "rgba(255,255,255,0.7)" }}>Administrator</div>
        </div>
        <button onClick={logout} style={{
          display: "flex", alignItems: "center", gap: "6px",
          padding: "7px 14px", borderRadius: "8px",
          border: "1px solid rgba(255,255,255,0.4)",
          background: "transparent", cursor: "pointer",
          fontSize: "13px", color: "#fff", fontWeight: 500,
          transition: "all 0.15s",
        }}
          onMouseEnter={e => { e.currentTarget.style.background = "rgba(255,255,255,0.15)"; }}
          onMouseLeave={e => { e.currentTarget.style.background = "transparent"; }}
        >
          ↪ Logout
        </button>
      </div>
    </nav>
  );
}
