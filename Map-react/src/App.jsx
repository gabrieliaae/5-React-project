import "./leafletIconFix.js";
import { useState } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Polygon,
  useMapEvents,
} from "react-leaflet";
import "./App.css";

// --- Sample data ---
const INITIAL_PINS = [
  {
    id: 1,
    position: [42.26643, 42.698699],
    title: "kutaisi simon",
    description: "Saqartvelos Mamaqalaqi",
  },
];

const INITIAL_POLYGONS = [
  {
    id: 1,
    name: "Zone A",
    color: "#3388ff",
    positions: [
      [51.509, -0.08],
      [51.503, -0.06],
      [51.51, -0.047],
    ],
  },
];

// --- Component to capture map clicks and add new pins ---
function MapClickHandler({ onAddPin }) {
  useMapEvents({
    click(e) {
      const title = prompt("Enter pin title:");
      if (!title) return;
      const description = prompt("Enter pin description:");
      onAddPin({ position: [e.latlng.lat, e.latlng.lng], title, description });
    },
  });
  return null;
}

// --- Main App ---
export default function App() {
  const [pins, setPins] = useState(INITIAL_PINS);
  const [polygons, setPolygons] = useState(INITIAL_POLYGONS);
  const [newPolyName, setNewPolyName] = useState("");

  // Add a pin at a clicked location
  function handleAddPin({ position, title, description }) {
    setPins((prev) => [
      ...prev,
      { id: Date.now(), position, title, description },
    ]);
  }

  // Remove a pin by id
  function handleRemovePin(id) {
    setPins((prev) => prev.filter((p) => p.id !== id));
  }

  // Add a hardcoded demo polygon
  function handleAddPolygon() {
    if (!newPolyName.trim()) return alert("Please enter a polygon name.");
    const newPoly = {
      id: Date.now(),
      name: newPolyName,
      color:
        "#" +
        Math.floor(Math.random() * 0xffffff)
          .toString(16)
          .padStart(6, "0"),
      positions: [
        [51.52, -0.12],
        [51.53, -0.09],
        [51.515, -0.07],
        [51.505, -0.1],
      ],
    };
    setPolygons((prev) => [...prev, newPoly]);
    setNewPolyName("");
  }

  // Remove a polygon by id
  function handleRemovePolygon(id) {
    setPolygons((prev) => prev.filter((p) => p.id !== id));
  }

  return (
    <div style={{ display: "flex", height: "100vh", fontFamily: "sans-serif" }}>
      {/* ---- Sidebar ---- */}
      <div
        style={{
          width: 260,
          padding: 16,
          background: "#f4f4f4",
          overflowY: "auto",
          borderRight: "1px solid #ccc",
        }}
      >
        <h2>📍 Pins</h2>
        <p style={{ fontSize: 12, color: "#666" }}>
          Click on the map to add a pin.
        </p>
        {pins.map((pin) => (
          <div
            key={pin.id}
            style={{
              background: "#fff",
              borderRadius: 6,
              padding: 8,
              marginBottom: 8,
              boxShadow: "0 1px 3px rgba(0,0,0,.1)",
            }}
          >
            <strong>{pin.title}</strong>
            <p style={{ fontSize: 12, margin: "4px 0" }}>{pin.description}</p>
            <button
              onClick={() => handleRemovePin(pin.id)}
              style={{
                fontSize: 11,
                color: "red",
                background: "none",
                border: "none",
                cursor: "pointer",
              }}
            >
              ✕ Remove
            </button>
          </div>
        ))}

        <h2>🔷 Polygons</h2>
        <div style={{ display: "flex", gap: 4, marginBottom: 8 }}>
          <input
            value={newPolyName}
            onChange={(e) => setNewPolyName(e.target.value)}
            placeholder="Zone name..."
            style={{
              flex: 1,
              padding: "4px 8px",
              borderRadius: 4,
              border: "1px solid #ccc",
            }}
          />
          <button
            onClick={handleAddPolygon}
            style={{
              padding: "4px 10px",
              borderRadius: 4,
              background: "#3388ff",
              color: "#fff",
              border: "none",
              cursor: "pointer",
            }}
          >
            Add
          </button>
        </div>
        {polygons.map((poly) => (
          <div
            key={poly.id}
            style={{
              background: "#fff",
              borderRadius: 6,
              padding: 8,
              marginBottom: 8,
              boxShadow: "0 1px 3px rgba(0,0,0,.1)",
              borderLeft: `4px solid ${poly.color}`,
            }}
          >
            <strong>{poly.name}</strong>
            <button
              onClick={() => handleRemovePolygon(poly.id)}
              style={{
                fontSize: 11,
                color: "red",
                background: "none",
                border: "none",
                cursor: "pointer",
                float: "right",
              }}
            >
              ✕
            </button>
          </div>
        ))}
      </div>

      {/* ---- Map ---- */}
      <MapContainer center={[51.505, -0.09]} zoom={13} style={{ flex: 1 }}>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <MapClickHandler onAddPin={handleAddPin} />

        {/* Render Pins */}
        {pins.map((pin) => (
          <Marker key={pin.id} position={pin.position}>
            <Popup>
              <strong>{pin.title}</strong>
              <br />
              {pin.description}
            </Popup>
          </Marker>
        ))}

        {/* Render Polygons */}
        {polygons.map((poly) => (
          <Polygon
            key={poly.id}
            positions={poly.positions}
            pathOptions={{ color: poly.color, fillOpacity: 0.3 }}
          />
        ))}
      </MapContainer>
    </div>
  );
}
