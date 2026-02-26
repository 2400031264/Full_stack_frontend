import { cityInfo } from "../data/cityData.jsx";

export default function CityInfoPage() {
  return (
    <div style={{ padding: "32px 40px", fontFamily: "'Segoe UI', system-ui, sans-serif" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "6px" }}>
        <span style={{ fontSize: "28px" }}>🏙</span>
        <h1 style={{ fontSize: "28px", fontWeight: 700, color: "#111", margin: 0 }}>City Information</h1>
      </div>
      <p style={{ color: "#888", fontSize: "14px", marginBottom: "28px" }}>Comprehensive details about Smart Metro City</p>

      {/* Hero */}
      <div style={{
        background: "linear-gradient(135deg, #1e3a5f, #2d5a8e)",
        borderRadius: "12px", padding: "28px 32px", marginBottom: "24px",
      }}>
        <h2 style={{ fontSize: "24px", fontWeight: 700, color: "#fff", margin: "0 0 6px" }}>{cityInfo.name}</h2>
        <p style={{ color: "rgba(255,255,255,0.75)", margin: 0 }}>{cityInfo.tagline}</p>
      </div>

      {/* Stats Grid */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "16px", marginBottom: "24px" }}>
        {[
          { icon: "👥", label: "Population", value: cityInfo.population.toLocaleString(), sub: "Current residents" },
          { icon: "📍", label: "Area", value: cityInfo.area, sub: "Total city area" },
          { icon: "📅", label: "Established", value: cityInfo.established, sub: "Year founded" },
          { icon: "👤", label: "Mayor", value: cityInfo.mayor, sub: "Current mayor" },
        ].map(s => (
          <div key={s.label} style={{
            background: "#fff", borderRadius: "12px", padding: "24px",
            border: "1px solid #e5e7eb",
          }}>
            <div style={{ fontSize: "28px", marginBottom: "12px" }}>{s.icon}</div>
            <div style={{ fontSize: "13px", color: "#888", marginBottom: "4px" }}>{s.label}</div>
            <div style={{ fontSize: "22px", fontWeight: 700, color: "#111", marginBottom: "4px" }}>{s.value}</div>
            <div style={{ fontSize: "12px", color: "#aaa" }}>{s.sub}</div>
          </div>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px" }}>
        {/* About */}
        <div style={{ background: "#fff", borderRadius: "12px", border: "1px solid #e5e7eb", padding: "28px" }}>
          <h3 style={{ fontSize: "18px", fontWeight: 700, margin: "0 0 20px", color: "#111" }}>About the City</h3>
          <h4 style={{ fontSize: "15px", fontWeight: 600, color: "#111", margin: "0 0 8px" }}>History</h4>
          <p style={{ fontSize: "14px", color: "#555", lineHeight: 1.6, margin: "0 0 20px" }}>{cityInfo.history}</p>
          <h4 style={{ fontSize: "15px", fontWeight: 600, color: "#111", margin: "0 0 8px" }}>Geography</h4>
          <p style={{ fontSize: "14px", color: "#555", lineHeight: 1.6, margin: "0 0 20px" }}>{cityInfo.geography}</p>
          <h4 style={{ fontSize: "15px", fontWeight: 600, color: "#111", margin: "0 0 8px" }}>Economy</h4>
          <p style={{ fontSize: "14px", color: "#555", lineHeight: 1.6, margin: 0 }}>{cityInfo.economy}</p>
        </div>

        {/* Stats */}
        <div>
          <div style={{ background: "#fff", borderRadius: "12px", border: "1px solid #e5e7eb", padding: "28px", marginBottom: "20px" }}>
            <h3 style={{ fontSize: "18px", fontWeight: 700, margin: "0 0 6px", color: "#111" }}>Demographics & Statistics</h3>
            <h4 style={{ fontSize: "15px", fontWeight: 600, color: "#111", margin: "0 0 6px" }}>Population Growth</h4>
            <p style={{ fontSize: "13px", color: "#666", margin: "0 0 16px" }}>
              The city has experienced steady population growth over the past decades, attracting residents from around the world.
            </p>
            <div style={{ background: "#f9fafb", borderRadius: "8px", overflow: "hidden" }}>
              {[
                { label: "Current Population", value: "2,500,000" },
                { label: "Population Density", value: cityInfo.populationDensity },
                { label: "Annual Growth Rate", value: cityInfo.growthRate, color: "#16a34a" },
              ].map(row => (
                <div key={row.label} style={{
                  display: "flex", justifyContent: "space-between", padding: "10px 16px",
                  borderBottom: "1px solid #e5e7eb", fontSize: "13px",
                }}>
                  <span style={{ color: "#555" }}>{row.label}</span>
                  <span style={{ fontWeight: 600, color: row.color || "#111" }}>{row.value}</span>
                </div>
              ))}
            </div>
          </div>

          <div style={{ background: "#fff", borderRadius: "12px", border: "1px solid #e5e7eb", padding: "28px" }}>
            <h4 style={{ fontSize: "15px", fontWeight: 600, color: "#111", margin: "0 0 6px" }}>Infrastructure</h4>
            <p style={{ fontSize: "13px", color: "#666", margin: "0 0 16px" }}>
              The city boasts modern infrastructure with extensive public transportation, healthcare facilities, educational institutions, and recreational amenities.
            </p>
            <div style={{ background: "#f9fafb", borderRadius: "8px", overflow: "hidden" }}>
              {[
                { label: "Public Schools", value: cityInfo.publicSchools },
                { label: "Healthcare Facilities", value: cityInfo.healthcareFacilities },
                { label: "Parks & Recreation", value: cityInfo.parksRecreation },
              ].map(row => (
                <div key={row.label} style={{
                  display: "flex", justifyContent: "space-between", padding: "10px 16px",
                  borderBottom: "1px solid #e5e7eb", fontSize: "13px",
                }}>
                  <span style={{ color: "#555" }}>{row.label}</span>
                  <span style={{ fontWeight: 600, color: "#111" }}>{row.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
