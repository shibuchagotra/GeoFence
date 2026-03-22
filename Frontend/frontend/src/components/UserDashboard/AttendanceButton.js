import { useState } from "react";
import axios from "axios";

function AttendanceButton({ location, inside, videoRef }) {
  const [loading, setLoading] = useState(false);

  const markAttendance = async () => {

    if (!inside) {
      alert("❌ Outside geofence");
      return;
    }

    if (!videoRef.current) {
      alert("Camera not ready ❗");
      return;
    }

    setLoading(true);

    try {
      const video = videoRef.current;

      // 📸 Capture frame
      const canvas = document.createElement("canvas");
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;

      const ctx = canvas.getContext("2d");
      ctx.drawImage(video, 0, 0);

      const faceData = canvas.toDataURL("image/png");

      // 🚀 API CALL
      const token = localStorage.getItem("token");

      const res = await axios.post(
        "http://localhost:8080/attendance/mark",
        {
          latitude: location.lat,
          longitude: location.lng,
          faceData
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      alert(res.data);

    } catch (err) {
      console.error(err);
      alert("❌ Failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={markAttendance}
      disabled={!inside || loading}
      className={`attendance-btn ${inside ? "enabled" : "disabled"}`}
    >
      {loading ? "⏳ Processing..." : "📸 Mark Attendance"}
    </button>
  );
}

export default AttendanceButton;