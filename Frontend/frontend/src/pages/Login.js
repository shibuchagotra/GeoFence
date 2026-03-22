import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../axiosConfig";
import "./Auth.css";

function Login() {
  const [role, setRole] = useState("USER");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
const res = await API.post("/user/login", {
  email,
  password
});


  // ✅ extract properly
  const token = res.data.token;
  const user  = res.data.user;

  // ✅ store in localStorage
  localStorage.setItem("token", token);
  localStorage.setItem("userId", user.id);
  localStorage.setItem("userName", user.name);
  localStorage.setItem("userRole", user.role);

      if (user.role === "ADMIN") {
        navigate("/admin");
      } else {
        navigate("/user");
      }

    } catch (err) {
      setError("Invalid email or password.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">

      <div className="auth-card">

        {/* 🌍 GeoFence Header */}
        <div style={{ textAlign: "center", marginBottom: "20px" }}>
          <h1 style={{ color: "#3b82f6", fontSize: "28px" }}>
            🌍 GeoFence
          </h1>
          <p style={{ color: "#94a3b8", fontSize: "14px" }}>
            Smart Attendance System
          </p>
        </div>

        {/* 👋 Welcome */}
        <h2 style={{ textAlign: "center", marginBottom: "10px" }}>
          Welcome Back 👋
        </h2>
        <p style={{ textAlign: "center", marginBottom: "20px", color: "#64748b" }}>
          Login to continue
        </p>

        {/* Role Toggle */}
        <div className="role-toggle">
          <button
            className={`role-btn ${role === "USER" ? "active-user" : ""}`}
            onClick={() => setRole("USER")}
          >
            👤 User
          </button>

          <button
            className={`role-btn ${role === "ADMIN" ? "active-admin" : ""}`}
            onClick={() => setRole("ADMIN")}
          >
            🛡️ Admin
          </button>
        </div>

        <form onSubmit={handleLogin} className="auth-form">

          {/* Email */}
          <div className="input-wrap">
            <input
              type="email"
              placeholder="📧 Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          {/* Password */}
          <div className="input-wrap">
            <input
              type="password"
              placeholder="🔒 Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {error && (
            <div className="auth-error">
              ⚠️ {error}
            </div>
          )}

          <button
            type="submit"
            className={`auth-submit ${
              role === "ADMIN" ? "submit-admin" : "submit-user"
            }`}
            disabled={loading}
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        <p className="auth-footer">
          Don’t have an account? <Link to="/register">Register</Link>
        </p>

      </div>
    </div>
  );
}

export default Login;