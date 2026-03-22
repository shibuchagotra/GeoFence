import axios from "axios";

function FenceButton({ location, radius }) {

  const handleSave = async () => {

    if (!location) {
      alert("❌ Select location first");
      return;
    }

    try {
      const token = localStorage.getItem("token");

      await axios.post(
        "http://localhost:8080/fence/set",
        {
          latitude: location.lat,
          longitude: location.lng,
          radius: Number(radius)
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      alert("✅ Fence saved successfully");

    } catch (err) {
      console.error(err);
      alert("❌ Failed to save fence");
    }
  };

  return (
    <button
      onClick={handleSave}
      style={{
        marginTop: "15px",
        padding: "10px 20px",
        background: "#4ade80",
        border: "none",
        borderRadius: "8px",
        cursor: "pointer"
      }}
    >
      💾 Save GeoFence
    </button>
  );
}

export default FenceButton;