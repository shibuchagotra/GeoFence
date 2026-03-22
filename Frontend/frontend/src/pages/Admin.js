import { useState, useEffect } from "react";
import axios from "axios";
import AdminMapView from "../components/AdminDashboard/AdminMapView";
import FenceButton from "../components/AdminDashboard/FenceButton";
import "./Dashboard.css"; 

function AdminDashboard() {
  const [location, setLocation] = useState(null);
  const [radius, setRadius] = useState(100);
  const [existingFence, setExistingFence] = useState(null);




  // 📡 Fetch existing fence
  useEffect(() => {
    const fetchFence = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await axios.get("http://localhost:8080/fence/current", {
          headers: { Authorization: `Bearer ${token}` }
        });

        if (res.data) {
          setExistingFence({
            lat: res.data.latitude,
            lng: res.data.longitude,
            radius: res.data.radius
          });

          setLocation({
            lat: res.data.latitude,
            lng: res.data.longitude
          });

          setRadius(res.data.radius);
        }
      } catch {
        console.log("No existing fence");
      }
    };

    fetchFence();
  }, []);

  return (
    <div className="dashboard-page">

      {/* CONTENT */}
      <div className="dashboard-container">

        <h1 className="dashboard-title">Admin GeoFence Setup</h1>

        {/* MAP */}
        <div style={{ marginTop: "20px" }}>
          <AdminMapView
            location={location}
            setLocation={setLocation}
            radius={radius}
            existingFence={existingFence}
          />
        </div>

        {/* LOCATION */}
        {location && (
          <div className="location-info">
            <span>📍 Selected Location:</span>
            <code>
              {location.lat.toFixed(6)}, {location.lng.toFixed(6)}
            </code>
          </div>
        )}

        {/* RADIUS */}
        <div style={{ marginTop: "15px" }}>
          <label>Radius (meters): </label>
          <input
            type="number"
            value={radius}
            onChange={(e) => setRadius(Number(e.target.value))}
          />
        </div>

        {/* SAVE BUTTON */}
        <div className="button-wrapper">
          <FenceButton location={location} radius={radius} />
        </div>

      </div>
    </div>
  );
}

export default AdminDashboard;