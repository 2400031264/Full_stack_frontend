import { useState } from "react";
import { useApp } from "../../context/AppContext.jsx";

export default function AdminLoginPage() {
  const { login, setCurrentPage } = useApp();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = () => {
    if (!email || !password) return;
    login("admin");
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #f5f3ff 0%, #faf5ff 50%, #ede9fe 100%)",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      padding: "30px 20px",
      fontFamily: "'Segoe UI', system-ui, sans-serif",
    }}>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "36px" }}>
        <span style={{ fontSize: "26px", color: "#7c3aed" }}>🏙</span>
        <span style={{ fontWeight: 700, fontSize: "20px", color: "#111" }}>Smart City Portal</span>
        <button onClick={() => setCurrentPage("home")} style={{
          background: "transparent", border: "none", cursor: "pointer",
          color: "#555", fontSize: "14px", display: "flex", alignItems: "center", gap: "4px", marginLeft: "8px",
        }}>
          ← Back to Home
        </button>
      </div>

      {/* Card */}
      <div style={{
        background: "#fff", borderRadius: "16px", padding: "40px",
        border: "1px solid #e5e7eb", boxShadow: "0 4px 24px rgba(109,40,217,0.1)",
        width: "100%", maxWidth: "440px",
      }}>
        <div style={{ textAlign: "center", marginBottom: "20px" }}>
          <div style={{
            width: "60px", height: "60px", borderRadius: "50%",
            background: "#f3e8ff", display: "flex", alignItems: "center",
            justifyContent: "center", fontSize: "24px", margin: "0 auto 16px",
          }}>🛡</div>
          <h2 style={{ fontSize: "22px", fontWeight: 700, margin: "0 0 6px", color: "#111" }}>Admin Portal</h2>
          <p style={{ color: "#888", fontSize: "13px", margin: 0 }}>Authorized access only - Manage city resources</p>
        </div>

        {/* Warning */}
        <div style={{
          background: "#fffbeb", border: "1px solid #fde68a", borderRadius: "8px",
          padding: "10px 14px", marginBottom: "20px", display: "flex", gap: "8px", alignItems: "flex-start",
        }}>
          <span style={{ color: "#d97706", fontSize: "15px" }}>⚠</span>
          <span style={{ fontSize: "13px", color: "#92400e" }}>
            This portal is restricted to authorized city administrators only.
          </span>
        </div>

        <div style={{ marginBottom: "14px" }}>
          <label style={{ display: "block", fontSize: "13px", fontWeight: 600, color: "#374151", marginBottom: "6px" }}>Admin Email</label>
          <input type="email" placeholder="admin@city.gov" value={email} onChange={e => setEmail(e.target.value)}
            style={{ width: "100%", padding: "10px 14px", borderRadius: "8px", border: "1px solid #e5e7eb", fontSize: "14px", background: "#f9fafb", outline: "none", boxSizing: "border-box" }}
          />
        </div>

        <div style={{ marginBottom: "20px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
            <label style={{ fontSize: "13px", fontWeight: 600, color: "#374151" }}>Password</label>
            <button style={{ background: "none", border: "none", cursor: "pointer", color: "#7c3aed", fontSize: "13px" }}>Forgot password?</button>
          </div>
          <input type="password" placeholder="Enter admin password" value={password} onChange={e => setPassword(e.target.value)}
            style={{ width: "100%", padding: "10px 14px", borderRadius: "8px", border: "1px solid #e5e7eb", fontSize: "14px", background: "#f9fafb", outline: "none", boxSizing: "border-box" }}
          />
        </div>

        <button onClick={handleSubmit} style={{
          width: "100%", padding: "13px", borderRadius: "10px",
          background: "#7c3aed", color: "#fff", border: "none",
          fontWeight: 600, fontSize: "15px", cursor: "pointer", marginBottom: "14px",
          transition: "background 0.15s",
        }}
          onMouseEnter={e => e.currentTarget.style.background = "#6d28d9"}
          onMouseLeave={e => e.currentTarget.style.background = "#7c3aed"}
        >
          ↪ Admin Sign In
        </button>

        <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "14px" }}>
          <div style={{ flex: 1, height: "1px", background: "#e5e7eb" }} />
          <span style={{ fontSize: "13px", color: "#888" }}>Or</span>
          <div style={{ flex: 1, height: "1px", background: "#e5e7eb" }} />
        </div>

        <button onClick={() => login("admin")} style={{
          width: "100%", padding: "12px", borderRadius: "10px",
          background: "#fff", color: "#111", border: "1px solid #e5e7eb",
          fontWeight: 600, fontSize: "15px", cursor: "pointer", marginBottom: "14px",
        }}>
          Quick Demo Login
        </button>

        <div style={{ background: "#faf5ff", border: "1px solid #e9d5ff", borderRadius: "8px", padding: "10px 14px", marginBottom: "16px" }}>
          <span style={{ fontSize: "13px", color: "#7c3aed" }}>
            <strong>Demo Mode:</strong> Use quick login to explore admin features
          </span>
        </div>

        <div style={{ textAlign: "center", fontSize: "13px", color: "#888", marginBottom: "8px" }}>
          🔒 Secure admin authentication
        </div>
        <div style={{ textAlign: "center", fontSize: "13px", color: "#888" }}>
          Not an admin?{" "}
          <button onClick={() => setCurrentPage("citizen-login")} style={{ background: "none", border: "none", cursor: "pointer", color: "#7c3aed", fontWeight: 600, fontSize: "13px" }}>
            Citizen Login
          </button>
        </div>
        <div style={{ textAlign: "center", fontSize: "11px", color: "#aaa", marginTop: "8px" }}>
          Unauthorized access attempts are monitored and logged
        </div>
      </div>
    </div>
  );
}
