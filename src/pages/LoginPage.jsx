import { useState } from "react";
import { useApp } from "../context/AppContext.jsx";

export default function LoginPage({ userType = "citizen" }) {
  const { login, setCurrentPage } = useApp();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = () => {
    if (!email || !password) {
      setError("Please fill in all fields");
      return;
    }
    login(userType);
  };

  const handleQuickDemo = () => {
    login(userType);
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #f0f4ff 0%, #faf5ff 50%, #f0fdf4 100%)",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      padding: "30px 20px",
      fontFamily: "'Segoe UI', system-ui, sans-serif",
    }}>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "36px" }}>
        <span style={{ fontSize: "28px" }}>🏙</span>
        <span style={{ fontWeight: 700, fontSize: "20px", color: "#111" }}>Smart City Portal</span>
        <button onClick={() => setCurrentPage("home")} style={{
          background: "transparent", border: "none", cursor: "pointer",
          color: "#555", fontSize: "14px", display: "flex", alignItems: "center", gap: "4px",
          marginLeft: "8px",
        }}>
          ← Back to Home
        </button>
      </div>

      {/* Login Card */}
      <div style={{
        background: "#fff", borderRadius: "16px", padding: "40px",
        border: "1px solid #e5e7eb", boxShadow: "0 4px 24px rgba(0,0,0,0.08)",
        width: "100%", maxWidth: "440px",
      }}>
        <div style={{ textAlign: "center", marginBottom: "28px" }}>
          <div style={{
            width: "60px", height: "60px", borderRadius: "50%",
            background: userType === "citizen" ? "#dbeafe" : "#f3e8ff",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: "24px", margin: "0 auto 16px",
          }}>
            {userType === "citizen" ? "👤" : "🛡"}
          </div>
          <h2 style={{ fontSize: "24px", fontWeight: 700, margin: "0 0 8px", color: "#111" }}>
            {userType === "citizen" ? "Citizen Login" : "Admin Login"}
          </h2>
          <p style={{ color: "#888", fontSize: "14px", margin: 0 }}>
            Sign in to access city services and information
          </p>
        </div>

        {error && (
          <div style={{
            background: "#fef2f2", border: "1px solid #fecaca", borderRadius: "8px",
            padding: "10px 14px", marginBottom: "16px", color: "#ef4444", fontSize: "13px",
          }}>{error}</div>
        )}

        <div style={{ marginBottom: "16px" }}>
          <label style={{ display: "block", fontSize: "13px", fontWeight: 600, color: "#374151", marginBottom: "6px" }}>
            Email Address
          </label>
          <input
            type="email"
            placeholder="your.email@example.com"
            value={email}
            onChange={e => setEmail(e.target.value)}
            style={{
              width: "100%", padding: "11px 14px", borderRadius: "8px",
              border: "1px solid #e5e7eb", fontSize: "14px", color: "#111",
              background: "#f9fafb", outline: "none", boxSizing: "border-box",
            }}
          />
        </div>

        <div style={{ marginBottom: "20px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
            <label style={{ fontSize: "13px", fontWeight: 600, color: "#374151" }}>Password</label>
            <button style={{ background: "none", border: "none", cursor: "pointer", color: "#3b82f6", fontSize: "13px" }}>
              Forgot password?
            </button>
          </div>
          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            style={{
              width: "100%", padding: "11px 14px", borderRadius: "8px",
              border: "1px solid #e5e7eb", fontSize: "14px", color: "#111",
              background: "#f9fafb", outline: "none", boxSizing: "border-box",
            }}
          />
        </div>

        <button onClick={handleSubmit} style={{
          width: "100%", padding: "13px", borderRadius: "10px",
          background: userType === "citizen" ? "#111" : "#9333ea",
          color: "#fff", border: "none", fontWeight: 600, fontSize: "15px",
          cursor: "pointer", marginBottom: "16px",
        }}>
          ↪ Sign In
        </button>

        <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "16px" }}>
          <div style={{ flex: 1, height: "1px", background: "#e5e7eb" }} />
          <span style={{ fontSize: "13px", color: "#888" }}>Or</span>
          <div style={{ flex: 1, height: "1px", background: "#e5e7eb" }} />
        </div>

        <button onClick={handleQuickDemo} style={{
          width: "100%", padding: "13px", borderRadius: "10px",
          background: "#fff", color: "#111", border: "1px solid #e5e7eb",
          fontWeight: 600, fontSize: "15px", cursor: "pointer", marginBottom: "16px",
          transition: "background 0.15s",
        }}
          onMouseEnter={e => e.currentTarget.style.background = "#f9fafb"}
          onMouseLeave={e => e.currentTarget.style.background = "#fff"}
        >
          Quick Demo Login
        </button>

        <div style={{
          background: "#f0f9ff", border: "1px solid #bae6fd", borderRadius: "8px",
          padding: "10px 14px", marginBottom: "20px",
        }}>
          <span style={{ fontSize: "13px", color: "#0369a1" }}>
            <strong>Demo Mode:</strong> Use quick login to explore the platform
          </span>
        </div>

        <p style={{ textAlign: "center", fontSize: "14px", color: "#888" }}>
          Don't have an account?{" "}
          <button style={{ background: "none", border: "none", cursor: "pointer", color: "#3b82f6", fontWeight: 600, fontSize: "14px" }}>
            Sign up here
          </button>
        </p>
      </div>
    </div>
  );
}
