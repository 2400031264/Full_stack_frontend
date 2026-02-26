import { useApp } from "../context/AppContext.jsx";

const navItems = [
  { id: "dashboard", label: "Dashboard", icon: "⊞" },
  { id: "city-info", label: "City Info", icon: "ⓘ" },
  { id: "public-services", label: "Public Services", icon: "⊡" },
  { id: "infrastructure", label: "Infrastructure", icon: "⊟" },
  { id: "amenities", label: "Amenities", icon: "⌂" },
  { id: "report-issue", label: "Report Issue", icon: "⚠" },
  { id: "feedback", label: "Feedback", icon: "💬" },
];

export default function Navbar() {
  const { currentUser, currentPage, setCurrentPage, logout } = useApp();

  return (
    <nav style={{
      background: "#fff",
      borderBottom: "1px solid #e5e7eb",
      padding: "0 24px",
      display: "flex",
      alignItems: "center",
      gap: "4px",
      height: "56px",
      position: "sticky",
      top: 0,
      zIndex: 100,
      boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: "8px", marginRight: "16px", cursor: "pointer" }}
        onClick={() => setCurrentPage("dashboard")}>
        <span style={{ fontSize: "22px" }}>🏙</span>
        <span style={{ fontWeight: 700, fontSize: "16px", color: "#111" }}>Smart City</span>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: "2px", flex: 1 }}>
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setCurrentPage(item.id)}
            style={{
              padding: "6px 12px",
              borderRadius: "8px",
              border: "none",
              background: currentPage === item.id ? "#111" : "transparent",
              color: currentPage === item.id ? "#fff" : "#555",
              fontWeight: currentPage === item.id ? 600 : 400,
              cursor: "pointer",
              fontSize: "13px",
              display: "flex",
              alignItems: "center",
              gap: "5px",
              whiteSpace: "nowrap",
              transition: "all 0.15s",
            }}
            onMouseEnter={e => { if (currentPage !== item.id) e.currentTarget.style.background = "#f3f4f6"; }}
            onMouseLeave={e => { if (currentPage !== item.id) e.currentTarget.style.background = "transparent"; }}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
        <div style={{ textAlign: "right" }}>
          <div style={{ fontSize: "13px", fontWeight: 600, color: "#111" }}>{currentUser?.name}</div>
          <div style={{ fontSize: "11px", color: "#888" }}>{currentUser?.role}</div>
        </div>
        <button onClick={logout} style={{
          display: "flex", alignItems: "center", gap: "6px",
          padding: "6px 12px", borderRadius: "8px", border: "1px solid #e5e7eb",
          background: "transparent", cursor: "pointer", fontSize: "13px", color: "#555",
          transition: "all 0.15s",
        }}
          onMouseEnter={e => { e.currentTarget.style.background = "#f3f4f6"; }}
          onMouseLeave={e => { e.currentTarget.style.background = "transparent"; }}
        >
          ↪ Logout
        </button>
      </div>
    </nav>
  );
}
