import { useApp } from "../context/AppContext.jsx";
import { cityInfo, amenities } from "../data/cityData.jsx";

const StatCard = ({ label, value, icon }) => (
  <div style={{
    background: "#fff", borderRadius: "12px", padding: "20px 24px",
    border: "1px solid #e5e7eb", display: "flex", alignItems: "center",
    justifyContent: "space-between",
  }}>
    <div>
      <div style={{ fontSize: "13px", color: "#888", marginBottom: "6px" }}>{label}</div>
      <div style={{ fontSize: "26px", fontWeight: 700, color: "#111" }}>{value}</div>
    </div>
    <div style={{ fontSize: "28px" }}>{icon}</div>
  </div>
);

export default function DashboardPage() {
  const { issues, setCurrentPage, amenitiesData } = useApp();

  const openIssues = issues.filter(i => i.status === "open").length;
  const topAmenities = [...amenitiesData].filter(a => a.rating).sort((a, b) => b.rating - a.rating).slice(0, 3);

  return (
    <div style={{ padding: "0", fontFamily: "'Segoe UI', system-ui, sans-serif" }}>
      {/* Hero Banner */}
      <div style={{
        background: "linear-gradient(135deg, #1e3a5f 0%, #2d5a8e 100%)",
        padding: "48px 40px",
        position: "relative",
        overflow: "hidden",
        marginBottom: "32px",
      }}>
        <div style={{
          position: "absolute", inset: 0,
          backgroundImage: "url('https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=1400&q=60')",
          backgroundSize: "cover", backgroundPosition: "center",
          opacity: 0.35,
        }} />
        <div style={{ position: "relative" }}>
          <h1 style={{ fontSize: "36px", fontWeight: 800, color: "#fff", margin: "0 0 8px" }}>
            Welcome to Smart Metro City
          </h1>
          <p style={{ fontSize: "15px", color: "rgba(255,255,255,0.8)", margin: 0 }}>
            A modern smart city with advanced infrastructure and world-class amenities.
          </p>
        </div>
      </div>

      <div style={{ padding: "0 40px 40px" }}>
        {/* City info line */}
        <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "24px", fontSize: "13px", color: "#666" }}>
          <span>📍</span>
          <span>Area: {cityInfo.area} • Established: {cityInfo.established} • Mayor: {cityInfo.mayor}</span>
        </div>

        {/* Stats */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "16px", marginBottom: "32px" }}>
          <StatCard label="Population" value={cityInfo.population.toLocaleString()} icon="👥" />
          <StatCard label="Operational Services" value="4/4" icon="🏢" />
          <StatCard label="Good Infrastructure" value="3/4" icon="🏗" />
          <StatCard label="Open Issues" value={openIssues} icon="⚠️" />
        </div>

        {/* Quick Access */}
        <h2 style={{ fontSize: "20px", fontWeight: 700, color: "#111", marginBottom: "16px" }}>Quick Access</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "16px", marginBottom: "32px" }}>
          {[
            { label: "City Information", sub: "View comprehensive city details", icon: "🏙", page: "city-info" },
            { label: "Public Services", sub: "Access public services and facilities", icon: "🏢", page: "public-services" },
            { label: "Infrastructure", sub: "Monitor city infrastructure", icon: "🏗", page: "infrastructure" },
            { label: "Amenities", sub: "Explore city amenities", icon: "🎭", page: "amenities" },
          ].map(item => (
            <div key={item.page} onClick={() => setCurrentPage(item.page)} style={{
              background: "#fff", borderRadius: "12px", padding: "20px",
              border: "1px solid #e5e7eb", cursor: "pointer",
              transition: "box-shadow 0.15s, transform 0.15s",
            }}
              onMouseEnter={e => { e.currentTarget.style.boxShadow = "0 4px 16px rgba(0,0,0,0.1)"; e.currentTarget.style.transform = "translateY(-2px)"; }}
              onMouseLeave={e => { e.currentTarget.style.boxShadow = "none"; e.currentTarget.style.transform = "none"; }}
            >
              <div style={{ fontSize: "28px", marginBottom: "10px" }}>{item.icon}</div>
              <div style={{ fontSize: "15px", fontWeight: 600, color: "#111", marginBottom: "4px" }}>{item.label}</div>
              <div style={{ fontSize: "13px", color: "#888" }}>{item.sub}</div>
            </div>
          ))}
        </div>

        {/* Recent Issues + Top Amenities */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px" }}>
          {/* Recent Issues */}
          <div style={{ background: "#fff", borderRadius: "12px", border: "1px solid #e5e7eb", padding: "24px" }}>
            <h3 style={{ fontSize: "17px", fontWeight: 700, margin: "0 0 4px", color: "#111" }}>Recent Issues</h3>
            <p style={{ fontSize: "13px", color: "#888", margin: "0 0 20px" }}>Latest reported issues requiring attention</p>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {issues.slice(0, 2).map(issue => (
                <div key={issue.id} style={{
                  border: "1px solid #f3f4f6", borderRadius: "10px", padding: "14px",
                  display: "flex", justifyContent: "space-between", alignItems: "flex-start",
                }}>
                  <div style={{ display: "flex", gap: "10px" }}>
                    <span style={{ fontSize: "18px", marginTop: "1px" }}>⚠️</span>
                    <div>
                      <div style={{ fontSize: "14px", fontWeight: 600, color: "#111", marginBottom: "3px" }}>{issue.title}</div>
                      <div style={{ fontSize: "12px", color: "#888" }}>{issue.location}</div>
                      <div style={{ fontSize: "12px", color: "#888" }}>Reported: {issue.date}</div>
                    </div>
                  </div>
                  <span style={{
                    padding: "3px 10px", borderRadius: "20px", fontSize: "12px", fontWeight: 600,
                    background: issue.status === "open" ? "#ef4444" : "#f59e0b",
                    color: "#fff",
                  }}>
                    {issue.status}
                  </span>
                </div>
              ))}
            </div>
            <button onClick={() => setCurrentPage("report-issue")} style={{
              width: "100%", marginTop: "16px", padding: "10px",
              borderRadius: "8px", border: "1px solid #e5e7eb", background: "transparent",
              cursor: "pointer", fontSize: "13px", color: "#555", fontWeight: 500,
            }}>
              View All Issues
            </button>
          </div>

          {/* Top Amenities */}
          <div style={{ background: "#fff", borderRadius: "12px", border: "1px solid #e5e7eb", padding: "24px" }}>
            <h3 style={{ fontSize: "17px", fontWeight: 700, margin: "0 0 4px", color: "#111" }}>Top Amenities</h3>
            <p style={{ fontSize: "13px", color: "#888", margin: "0 0 20px" }}>Highest rated city amenities</p>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {topAmenities.map(a => (
                <div key={a.id} style={{
                  border: "1px solid #f3f4f6", borderRadius: "10px", padding: "14px",
                  display: "flex", justifyContent: "space-between", alignItems: "center",
                }}>
                  <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                    <span style={{ fontSize: "20px" }}>🎭</span>
                    <div>
                      <div style={{ fontSize: "14px", fontWeight: 600, color: "#111" }}>{a.name}</div>
                      <div style={{ fontSize: "12px", color: "#888" }}>{a.location}</div>
                      <span style={{
                        display: "inline-block", marginTop: "4px",
                        padding: "2px 8px", borderRadius: "20px", fontSize: "11px",
                        background: "#f3f4f6", color: "#555",
                      }}>{a.category.toLowerCase()}</span>
                    </div>
                  </div>
                  <span style={{ color: "#16a34a", fontWeight: 700, fontSize: "15px" }}>↑ {a.rating}</span>
                </div>
              ))}
            </div>
            <button onClick={() => setCurrentPage("amenities")} style={{
              width: "100%", marginTop: "16px", padding: "10px",
              borderRadius: "8px", border: "1px solid #e5e7eb", background: "transparent",
              cursor: "pointer", fontSize: "13px", color: "#555", fontWeight: 500,
            }}>
              Explore Amenities
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
