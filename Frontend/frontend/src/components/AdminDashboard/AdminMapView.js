import { useEffect, useState, useCallback, useRef } from "react";
import { GoogleMap, Marker, Circle, useLoadScript } from "@react-google-maps/api";

const containerStyle = {
  width: "100%",
  height: "500px"
};

function AdminMapView({ location, setLocation, radius, existingFence }) {
  const [center, setCenter] = useState({ lat: 16.5062, lng: 80.6480 }); // fallback
  const mapRef = useRef(null);

  const { isLoaded } = useLoadScript({
    googleMapsApiKey: process.env.REACT_APP_GOOGLE_MAPS_API_KEY
  });

  // Center map on existing fence if present, else admin location
  useEffect(() => {
    if (existingFence) {
      setCenter({ lat: existingFence.lat, lng: existingFence.lng });
      setLocation({ lat: existingFence.lat, lng: existingFence.lng });
    } else {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const loc = { lat: pos.coords.latitude, lng: pos.coords.longitude };
          setCenter(loc);
          setLocation(loc);
        },
        () => console.log("Location permission denied")
      );
    }
  }, [existingFence, setLocation]);

  // Handle map clicks to set new fence
  const onMapClick = useCallback((e) => {
    const newLoc = { lat: e.latLng.lat(), lng: e.latLng.lng() };
    setLocation(newLoc);
    if (mapRef.current) mapRef.current.panTo(newLoc);
  }, [setLocation]);

  if (!isLoaded) return <div>Loading Map...</div>;

  return (
    <GoogleMap
      mapContainerStyle={containerStyle}
      center={center}
      zoom={16}
      onLoad={(map) => (mapRef.current = map)}
      onClick={onMapClick}
    >
      {/* Existing Fence Circle */}
      {existingFence && (
        <Circle
          center={{ lat: existingFence.lat, lng: existingFence.lng }}
          radius={existingFence.radius}
          options={{
            fillColor: "#f59e0b", // amber for existing
            fillOpacity: 0.25,
            strokeColor: "#b45309",
            strokeWeight: 2
          }}
        />
      )}

      {/* New / Admin-set Fence Circle */}
      {location && radius && (
        <Circle
          center={location}
          radius={radius}
          options={{
            fillColor: "#22c55e", // green for new
            fillOpacity: 0.25,
            strokeColor: "#16a34a",
            strokeWeight: 2
          }}
        />
      )}

      {/* Fence Marker */}
      {location && <Marker position={location} />}
    </GoogleMap>
  );
}

export default AdminMapView;