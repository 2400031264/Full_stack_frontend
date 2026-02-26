import { useApp } from "../../context/AppContext.jsx";
import { publicServices, infrastructure } from "../../data/cityData.jsx";

export default function AdminDashboard() {
  const { issues, feedback, setCurrentPage } = useApp();

  const openIssues = issues.filter(i => i.status === "open").length;
  const inProgress = issues.filter(i => i.status === "in-progress").length;
  const resolved = issues.filter(i => i.status === "resolved").length;
  const operational = publicServices.filter(s => s.status === "operational").length;
  const goodInfra = infrastructure.filter(i => i.status === "good").length;

  const allRatings = [4.9, 4.8, 4.7];
  const avgRating = (allRatings.reduce((a, b) => a + b, 0) / allRatings.length).toFixed(2);

  const statCards = [
    { label: "Total Population", value: "2,500,000", sub: "+2.5%", subColor: "#16a34a", icon: "👥", iconBg: "#dbeafe" },
    { label: "Public Services", value: "4", sub: `${operational} operational`, icon: "🏢", iconBg: "#dcfce7" },
    { label: "Infrastructure Items", value: "4", sub: `${goodInfra} in good condition`, icon: "🏗", iconBg: "#f3e8ff" },
    { label: "City Amenities", value: "4", sub: `Avg rating: ${avgRating} ⭐`, icon: "🎭", iconBg: "#fce7f3" },
  ];

  const issueCards = [
    { label: "Open Issues", value: openIssues, icon: "❌", color: "#dc2626" },
    { label: "In Progress", value: inProgress, icon: "⏰", color: "#d97706" },
    { label: "Resolved", value: resolved, icon: "✅", color: "#16a34a" },
    { label: "Total Feedback", value: feedback.length, icon: "📊", color: "#3b82f6" },
  ];

  return (
    <div style={{ padding: "32px 40px", fontFamily: "'Segoe UI', system-ui, sans-serif" }}>
      <h1 style={{ fontSize: "28px", fontWeight: 700, color: "#111", margin: "0 0 6px" }}>Admin Dashboard</h1>
      <p style={{ color: "#666", fontSize: "14px", marginBottom: "28px" }}>
        Welcome back, City Administrator. Here's an overview of your city management system.
      </p>

      {/* Top Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "16px", marginBottom: "20px" }}>
        {statCards.map(s => (
          <div key={s.label} style={{ background: "#fff", borderRadius: "12px", padding: "22px", border: "1px solid #e5e7eb" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "14px" }}>
              <div style={{ width: "40px", height: "40px", borderRadius: "10px", background: s.iconBg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "20px" }}>
                {s.icon}
              </div>
              {s.subColor && (
                <span style={{ fontSize: "12px", color: s.subColor, background: "#f0fdf4", padding: "2px 8px", borderRadius: "20px", fontWeight: 600 }}>
                  ↑ {s.sub.split(" ")[0]}
                </span>
              )}
            </div>
            <div style={{ fontSize: "12px", color: "#888", marginBottom: "4px" }}>{s.label}</div>
            <div style={{ fontSize: "26px", fontWeight: 700, color: "#111", marginBottom: "4px" }}>{s.value}</div>
            <div style={{ fontSize: "12px", color: "#888" }}>{s.sub}</div>
          </div>
        ))}
      </div>

      {/* Issue Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "16px", marginBottom: "24px" }}>
        {issueCards.map(s => (
          <div key={s.label} style={{ background: "#fff", borderRadius: "12px", padding: "20px", border: "1px solid #e5e7eb", display: "flex", alignItems: "center", gap: "14px" }}>
            <span style={{ fontSize: "24px" }}>{s.icon}</span>
            <div>
              <div style={{ fontSize: "28px", fontWeight: 700, color: s.color }}>{s.value}</div>
              <div style={{ fontSize: "13px", color: "#888" }}>{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions + Recent Issues */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", marginBottom: "20px" }}>
        {/* Quick Actions */}
        <div style={{ background: "#fff", borderRadius: "12px", border: "1px solid #e5e7eb", padding: "24px" }}>
          <h3 style={{ fontSize: "16px", fontWeight: 700, margin: "0 0 4px", color: "#111" }}>Quick Management Actions</h3>
          <p style={{ fontSize: "13px", color: "#888", margin: "0 0 18px" }}>Access key management features</p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
            {[
              { label: "Edit City Info", icon: "ℹ️", color: "#3b82f6", page: "admin-city-info" },
              { label: "Manage Services", icon: "🏢", color: "#16a34a", page: "admin-services" },
              { label: "Infrastructure", icon: "🏗", color: "#7c3aed", page: "admin-infrastructure" },
              { label: "Review Issues", icon: "⚠️", color: "#f97316", page: "admin-issues" },
            ].map(item => (
              <div key={item.label} onClick={() => setCurrentPage(item.page)} style={{
                border: "1px solid #e5e7eb", borderRadius: "10px", padding: "18px",
                textAlign: "center", cursor: "pointer", transition: "all 0.15s",
              }}
                onMouseEnter={e => { e.currentTarget.style.background = "#f9fafb"; e.currentTarget.style.transform = "translateY(-1px)"; }}
                onMouseLeave={e => { e.currentTarget.style.background = "#fff"; e.currentTarget.style.transform = "none"; }}
              >
                <div style={{ fontSize: "26px", marginBottom: "8px" }}>{item.icon}</div>
                <div style={{ fontSize: "13px", fontWeight: 600, color: "#111" }}>{item.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Issues */}
        <div style={{ background: "#fff", borderRadius: "12px", border: "1px solid #e5e7eb", padding: "24px" }}>
          <h3 style={{ fontSize: "16px", fontWeight: 700, margin: "0 0 4px", color: "#111" }}>Recent Issues</h3>
          <p style={{ fontSize: "13px", color: "#888", margin: "0 0 18px" }}>Latest reported issues requiring attention</p>
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {issues.slice(0, 2).map(issue => (
              <div key={issue.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 14px", border: "1px solid #f3f4f6", borderRadius: "8px" }}>
                <div>
                  <div style={{ fontSize: "14px", fontWeight: 600, color: "#111" }}>{issue.title}</div>
                  <div style={{ fontSize: "12px", color: "#888" }}>{issue.location}</div>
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
          <button onClick={() => setCurrentPage("admin-issues")} style={{
            width: "100%", marginTop: "14px", padding: "10px",
            borderRadius: "8px", border: "1px solid #e5e7eb", background: "transparent",
            cursor: "pointer", fontSize: "13px", color: "#555",
          }}>
            View All Issues
          </button>
        </div>
      </div>

      {/* Services + Infrastructure Status */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
        <div style={{ background: "#fff", borderRadius: "12px", border: "1px solid #e5e7eb", padding: "24px" }}>
          <h3 style={{ fontSize: "16px", fontWeight: 700, margin: "0 0 16px", color: "#111" }}>Public Services Status</h3>
          {[
            { label: "Operational", value: operational, color: "#16a34a" },
            { label: "Under Maintenance", value: 0, color: "#d97706" },
            { label: "Closed", value: 0, color: "#dc2626" },
          ].map(s => (
            <div key={s.label} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "12px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <div style={{ width: "10px", height: "10px", borderRadius: "50%", background: s.color }} />
                <span style={{ fontSize: "14px", color: "#555" }}>{s.label}</span>
              </div>
              <span style={{ fontSize: "14px", fontWeight: 700, color: s.color }}>{s.value}</span>
            </div>
          ))}
        </div>

        <div style={{ background: "#fff", borderRadius: "12px", border: "1px solid #e5e7eb", padding: "24px" }}>
          <h3 style={{ fontSize: "16px", fontWeight: 700, margin: "0 0 16px", color: "#111" }}>Infrastructure Status</h3>
          {[
            { label: "Good Condition", value: infrastructure.filter(i => i.status === "good").length, color: "#16a34a" },
            { label: "Fair Condition", value: infrastructure.filter(i => i.status === "fair").length, color: "#d97706" },
            { label: "Needs Attention", value: infrastructure.filter(i => i.status === "poor").length, color: "#dc2626" },
            { label: "Under Construction", value: 0, color: "#3b82f6" },
          ].map(s => (
            <div key={s.label} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "10px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <div style={{ width: "10px", height: "10px", borderRadius: "50%", background: s.color }} />
                <span style={{ fontSize: "14px", color: "#555" }}>{s.label}</span>
              </div>
              <span style={{ fontSize: "14px", fontWeight: 700, color: s.color }}>{s.value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
