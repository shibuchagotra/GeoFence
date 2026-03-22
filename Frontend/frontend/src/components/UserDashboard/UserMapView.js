import React, { useEffect, useState } from "react";
import { GoogleMap, Marker, Circle, useLoadScript } from "@react-google-maps/api";
import axios from "axios";

const containerStyle = {
  width: "100%",
  height: "420px",
  borderRadius: "16px",
  overflow: "hidden",
  boxShadow: "0 8px 32px rgba(0,0,0,0.15)"
};

// Distance calculation
function calculateDistance(lat1, lon1, lat2, lon2) {
  const R = 6371000;
  const latDistance = (lat2 - lat1) * (Math.PI / 180);
  const lonDistance = (lon2 - lon1) * (Math.PI / 180);

  const a =
    Math.sin(latDistance / 2) ** 2 +
    Math.cos(lat1 * (Math.PI / 180)) *
      Math.cos(lat2 * (Math.PI / 180)) *
      Math.sin(lonDistance / 2) ** 2;

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

function MapView({ setLocation, setInside }) {
  const [userLocation, setUserLocation] = useState(null);
  const [fence, setFence] = useState(null);

  const { isLoaded } = useLoadScript({
    googleMapsApiKey: process.env.REACT_APP_GOOGLE_MAPS_API_KEY
  });

  // ✅ Fetch fence from backend
  useEffect(() => {
    const fetchFence = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await axios.get("http://localhost:8080/fence/current", {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });

        const data = res.data;
        console.log("Fence data:", data);

        // ✅ Correct mapping (IMPORTANT FIX)
        if (data?.latitude && data?.longitude) {
          setFence({
            lat: Number(data.latitude),
            lng: Number(data.longitude),
            radius: Number(data.radius)
          });
        }

      } catch (err) {
        console.error("Failed to fetch fence:", err);
      }
    };

    fetchFence();
  }, []);

  // ✅ Get user location
  useEffect(() => {
    if (!navigator.geolocation) return;

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const loc = {
          lat: pos.coords.latitude,
          lng: pos.coords.longitude
        };

        setUserLocation(loc);
        if (setLocation) setLocation(loc);

        // Calculate inside/outside only if fence exists
        if (fence && setInside) {
          const dist = calculateDistance(
            loc.lat,
            loc.lng,
            fence.lat,
            fence.lng
          );

          setInside(dist <= fence.radius);
        }
      },
      (err) => console.error("Geolocation error:", err)
    );
  }, [fence, setLocation, setInside]);

  // ✅ Prevent crash before data loads
  if (!isLoaded || !fence) {
    return <div className="map-loading">Loading Map...</div>;
  }

  return (
    <GoogleMap
      mapContainerStyle={containerStyle}
      center={userLocation || { lat: fence.lat, lng: fence.lng }}
      zoom={16}
    >
      {/* Fence Marker */}
      <Marker
        position={{ lat: fence.lat, lng: fence.lng }}
        label={{
          text: "📍 Zone",
          color: "white",
          fontWeight: "bold"
        }}
      />

      {/* Fence Circle */}
      <Circle
        center={{ lat: fence.lat, lng: fence.lng }}
        radius={fence.radius}
        options={{
          fillColor: "#22c55e",
          fillOpacity: 0.25,
          strokeColor: "#16a34a",
          strokeWeight: 2
        }}
      />

      {/* User Marker */}
      {userLocation && (
        <Marker
          position={userLocation}
          icon={{
            url: "http://maps.google.com/mapfiles/ms/icons/blue-dot.png"
          }}
        />
      )}
    </GoogleMap>
  );
}

export default MapView;