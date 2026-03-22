import { useState, useEffect, useRef } from "react";

import MapView from "../components/UserDashboard/UserMapView";
import AttendanceButton from "../components/UserDashboard/AttendanceButton";
import "./Dashboard.css";

function Dashboard() {
  const [location, setLocation] = useState(null);
  const [inside, setInside] = useState(false);

  const videoRef = useRef(null);
  const streamRef = useRef(null);




  // 🎥 AUTO START CAMERA
  useEffect(() => {
    startCamera();

    return () => {
      // cleanup camera on unmount
      streamRef.current?.getTracks().forEach(track => track.stop());
    };
  }, []);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
      streamRef.current = stream;
    } catch {
      alert("Camera permission denied ❌");
    }
  };

  return (
    <div className="dashboard-page">

      {/* CONTENT */}
      <div className="dashboard-container">

        <h1 className="dashboard-title">GeoFence Attendance</h1>

        {/* STATUS */}
        <div className={`status-badge ${inside ? "status-inside" : "status-outside"}`}>
          {inside
            ? "✅ INSIDE GEOFENCE — You can mark attendance"
            : "❌ OUTSIDE GEOFENCE — Move into the zone"}
        </div>

        {/* SIDE BY SIDE */}
        <div style={{ display: "flex", gap: "20px", marginTop: "20px", flexWrap: "wrap" }}>

          {/* MAP */}
          <div style={{ flex: 1, minWidth: "300px" }}>
            <MapView setLocation={setLocation} setInside={setInside} />
          </div>

          {/* CAMERA */}
          <div style={{ flex: 1, minWidth: "300px", textAlign: "center" }}>
            <video
              ref={videoRef}
              autoPlay
              style={{
                width: "100%",
                borderRadius: "12px",
                border: "2px solid #333"
              }}
            />
            <p style={{ marginTop: "10px" }}>
              🎥 Camera is live
            </p>
          </div>

        </div>

        {/* LOCATION */}
        {location && (
          <div className="location-info">
            <span>📍 Your Location:</span>
            <code>
              {location.lat.toFixed(6)}, {location.lng.toFixed(6)}
            </code>
          </div>
        )}

        {/* BUTTON */}
        <div className="button-wrapper">
          {location ? (
            <AttendanceButton
              location={location}
              inside={inside}
              videoRef={videoRef}
            />
          ) : (
            <div className="locating-text">🔄 Fetching your location...</div>
          )}
        </div>

      </div>
    </div>
  );
}

export default Dashboard;