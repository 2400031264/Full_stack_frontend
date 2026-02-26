import { useApp } from "../../context/AppContext.jsx";
import { publicServices } from "../../data/cityData.jsx";

function ProgressBar({ label, value, color = "#7c3aed" }) {
  return (
    <div style={{ marginBottom: "16px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
        <span style={{ fontSize: "14px", color: "#555" }}>{label}</span>
        <span style={{ fontSize: "14px", fontWeight: 600, color: "#111" }}>{value}%</span>
      </div>
      <div style={{ height: "8px", background: "#e5e7eb", borderRadius: "20px", overflow: "hidden" }}>
        <div style={{
          height: "100%", width: `${value}%`, background: color, borderRadius: "20px",
          transition: "width 0.5s ease",
        }} />
      </div>
    </div>
  );
}

export default function AdminAnalyticsPage() {
  const { issues, feedback, amenitiesData } = useApp();

  const operational = publicServices.filter(s => s.status === "operational").length;
  const serviceAvailability = Math.round((operational / publicServices.length) * 100);
  const resolvedIssues = issues.filter(i => i.status === "resolved").length;
  const resolutionRate = issues.length > 0 ? Math.round((resolvedIssues / issues.length) * 100) : 0;

  const ratingsWithValues = amenitiesData.filter(a => a.rating);
  const avgAmenityRating = ratingsWithValues.length > 0
    ? (ratingsWithValues.reduce((s, a) => s + a.rating, 0) / ratingsWithValues.length).toFixed(2)
    : "0.00";

  const stats = [
    { label: "Service Availability", value: `${serviceAvailability}%`, sub: "+5% from last month", subColor: "#16a34a" },
    { label: "Average Amenity Rating", value: `${avgAmenityRating} ⭐`, sub: "+0.3 from last month", subColor: "#16a34a" },
    { label: "Issue Resolution Rate", value: `${resolutionRate}.0%`, sub: "-2% from last month", subColor: "#dc2626" },
    { label: "Total Feedback", value: String(feedback.length), sub: "+12 this week", subColor: "#16a34a" },
  ];

  return (
    <div style={{ padding: "32px 40px", fontFamily: "'Segoe UI', system-ui, sans-serif" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "6px" }}>
        <span style={{ fontSize: "28px", color: "#7c3aed" }}>📊</span>
        <h1 style={{ fontSize: "28px", fontWeight: 700, color: "#111", margin: 0 }}>Analytics & Reports</h1>
      </div>
      <p style={{ color: "#888", fontSize: "14px", marginBottom: "28px" }}>Comprehensive insights and metrics</p>

      {/* KPI Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "16px", marginBottom: "24px" }}>
        {stats.map(s => (
          <div key={s.label} style={{ background: "#fff", borderRadius: "12px", padding: "22px", border: "1px solid #e5e7eb" }}>
            <div style={{ fontSize: "13px", color: "#888", marginBottom: "8px" }}>{s.label}</div>
            <div style={{ fontSize: "28px", fontWeight: 700, color: "#111", marginBottom: "8px" }}>{s.value}</div>
            <div style={{ fontSize: "12px", color: s.subColor, display: "flex", alignItems: "center", gap: "4px" }}>
              {s.subColor === "#16a34a" ? "↑" : "↓"} {s.sub}
            </div>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", marginBottom: "20px" }}>
        {/* Service Performance */}
        <div style={{ background: "#fff", borderRadius: "12px", border: "1px solid #e5e7eb", padding: "24px" }}>
          <h3 style={{ fontSize: "16px", fontWeight: 700, margin: "0 0 20px", color: "#111" }}>Service Performance</h3>
          <ProgressBar label="Healthcare" value={95} />
          <ProgressBar label="Education" value={90} />
          <ProgressBar label="Transportation" value={85} />
          <ProgressBar label="Emergency" value={80} />
        </div>

        {/* Infrastructure Health */}
        <div style={{ background: "#fff", borderRadius: "12px", border: "1px solid #e5e7eb", padding: "24px" }}>
          <h3 style={{ fontSize: "16px", fontWeight: 700, margin: "0 0 20px", color: "#111" }}>Infrastructure Health</h3>
          <ProgressBar label="Roads" value={90} color="#16a34a" />
          <ProgressBar label="Bridges" value={83} color="#16a34a" />
          <ProgressBar label="Buildings" value={76} color="#16a34a" />
          <ProgressBar label="Parks" value={69} color="#16a34a" />
        </div>
      </div>

      {/* Issue breakdown + Amenity ratings */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
        <div style={{ background: "#fff", borderRadius: "12px", border: "1px solid #e5e7eb", padding: "24px" }}>
          <h3 style={{ fontSize: "16px", fontWeight: 700, margin: "0 0 20px", color: "#111" }}>Issue Status Breakdown</h3>
          {[
            { label: "Open", value: issues.filter(i => i.status === "open").length, color: "#ef4444", bg: "#fef2f2" },
            { label: "In Progress", value: issues.filter(i => i.status === "in-progress").length, color: "#f59e0b", bg: "#fffbeb" },
            { label: "Resolved", value: issues.filter(i => i.status === "resolved").length, color: "#22c55e", bg: "#f0fdf4" },
          ].map(s => (
            <div key={s.label} style={{
              display: "flex", justifyContent: "space-between", alignItems: "center",
              padding: "14px 16px", borderRadius: "8px", background: s.bg, marginBottom: "10px",
            }}>
              <span style={{ fontSize: "14px", color: "#555" }}>{s.label}</span>
              <span style={{ fontSize: "20px", fontWeight: 700, color: s.color }}>{s.value}</span>
            </div>
          ))}
        </div>

        <div style={{ background: "#fff", borderRadius: "12px", border: "1px solid #e5e7eb", padding: "24px" }}>
          <h3 style={{ fontSize: "16px", fontWeight: 700, margin: "0 0 20px", color: "#111" }}>Amenity Ratings</h3>
          {amenitiesData.filter(a => a.rating).map(a => (
            <div key={a.id} style={{ marginBottom: "14px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "5px" }}>
                <span style={{ fontSize: "13px", color: "#555" }}>{a.name}</span>
                <span style={{ fontSize: "13px", fontWeight: 600, color: "#111" }}>{a.rating}/5</span>
              </div>
              <div style={{ height: "7px", background: "#e5e7eb", borderRadius: "20px", overflow: "hidden" }}>
                <div style={{ height: "100%", width: `${(a.rating / 5) * 100}%`, background: "#fbbf24", borderRadius: "20px" }} />
              </div>
            </div>
          ))}
          <div style={{ marginTop: "16px", padding: "14px 16px", background: "#faf5ff", borderRadius: "8px", display: "flex", justifyContent: "space-between" }}>
            <span style={{ fontSize: "14px", color: "#7c3aed", fontWeight: 600 }}>Overall Average</span>
            <span style={{ fontSize: "14px", fontWeight: 700, color: "#7c3aed" }}>{avgAmenityRating}/5</span>
          </div>
        </div>
      </div>
    </div>
  );
}
