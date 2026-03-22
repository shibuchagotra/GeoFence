import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../axiosConfig";
import "./Auth.css";

function Register() {
  const [role, setRole] = useState("USER");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [faceData, setFaceData] = useState("");
  const [videoStream, setVideoStream] = useState(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  // 🎥 Start Camera
  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      const video = document.getElementById("video");
      video.srcObject = stream;
      setVideoStream(stream);
    } catch (err) {
      alert("Camera access denied ❌");
    }
  };

  // 📸 Capture Face
  const captureFace = () => {
    const video = document.getElementById("video");
    const canvas = document.createElement("canvas");

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    const ctx = canvas.getContext("2d");
    ctx.drawImage(video, 0, 0);

    const imageData = canvas.toDataURL("image/png");
    setFaceData(imageData);

    videoStream?.getTracks().forEach(track => track.stop());

    alert("Face captured ✅");
  };

  // 📝 Register
  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    if (role === "USER" && !faceData) {
      setError("Please capture your face before registering");
      setLoading(false);
      return;
    }

    try {
      await API.post("/user/register", {
  name,
  email,
  password,
  role,
  faceData: role === "USER" ? faceData : null
});

      alert("✅ Account created! Please login.");
      navigate("/");
    } catch (err) {
      setError("Registration failed. Email may already be in use.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="bg-grid" />
      <div className="bg-glow" />

      <div className="auth-card">

        {/* Logo */}
        <div className="auth-logo">
          <span className="logo-icon">📡</span>
          <span className="logo-text">
            GeoFence<span>Pro</span>
          </span>
        </div>

        <h2 className="auth-heading">Create account</h2>
        <p className="auth-sub">Join the geo-fencing attendance system</p>

        {/* Role Toggle */}
        <div className="role-toggle">
          <button
            type="button"
            className={`role-btn ${role === "USER" ? "active-user" : ""}`}
            onClick={() => setRole("USER")}
          >
            👤 User
          </button>

          <button
            type="button"
            className={`role-btn ${role === "ADMIN" ? "active-admin" : ""}`}
            onClick={() => setRole("ADMIN")}
          >
            🛡️ Admin
          </button>
        </div>

        <form onSubmit={handleRegister} className="auth-form">

          {/* Name */}
          <div className="input-group">
            <label>Full Name</label>
            <div className="input-wrap">
              <span className="input-icon">👤</span>
              <input
                type="text"
                placeholder="Your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
          </div>

          {/* Email */}
          <div className="input-group">
            <label>Email Address</label>
            <div className="input-wrap">
              <span className="input-icon">✉️</span>
              <input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          {/* Password */}
          <div className="input-group">
            <label>Password</label>
            <div className="input-wrap">
              <span className="input-icon">🔒</span>
              <input
                type="password"
                placeholder="Min. 6 characters"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                minLength={6}
                required
              />
            </div>
          </div>

          {/* 📸 Face Capture */}
          {role === "USER" && (
            <div className="face-section">
              <label className="face-label">Face Verification</label>

              <video id="video" autoPlay className="face-video" />

              <div className="face-buttons">
                <button type="button" onClick={startCamera} className="face-btn">
                  Start Camera
                </button>

                <button type="button" onClick={captureFace} className="face-btn">
                  Capture Face
                </button>
              </div>

              {faceData && (
                <p className="face-success">
                  Face captured ✅
                </p>
              )}
            </div>
          )}

          {/* Role Info */}
          <div
            className={`role-info ${
              role === "ADMIN" ? "role-info-admin" : "role-info-user"
            }`}
          >
            {role === "USER"
              ? "👤 Users must verify face + location to mark attendance."
              : "🛡️ Admins can manage users and view attendance."}
          </div>

          {error && <div className="auth-error">⚠️ {error}</div>}

          <button
            type="submit"
            className={`auth-submit ${
              role === "ADMIN" ? "submit-admin" : "submit-user"
            }`}
            disabled={loading}
          >
            {loading ? "Creating account..." : `Register as ${role}`}
          </button>
        </form>

        <p className="auth-footer">
          Already have an account? <Link to="/">Sign in here</Link>
        </p>

      </div>
    </div>
  );
}

export default Register;