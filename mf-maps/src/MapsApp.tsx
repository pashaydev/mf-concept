import React, { useState } from "react";
import "./styles.css";

interface Building {
  id: string;
  name: string;
  x: number;
  y: number;
  status: "normal" | "warning" | "critical";
  floors: number;
}

const buildings: Building[] = [
  { id: "A", name: "Building A", x: 15, y: 20, status: "critical", floors: 12 },
  { id: "B", name: "Building B", x: 45, y: 25, status: "normal", floors: 8 },
  { id: "C", name: "Building C", x: 75, y: 15, status: "warning", floors: 15 },
  { id: "D", name: "Building D", x: 25, y: 55, status: "normal", floors: 6 },
  { id: "E", name: "Building E", x: 55, y: 60, status: "normal", floors: 10 },
  { id: "F", name: "Building F", x: 80, y: 50, status: "warning", floors: 20 },
];

const MapsApp: React.FC = () => {
  const [selectedBuilding, setSelectedBuilding] = useState<Building | null>(null);
  const [viewMode, setViewMode] = useState<"map" | "list">("map");

  const getStatusColor = (status: Building["status"]) => {
    switch (status) {
      case "normal": return "#38a169";
      case "warning": return "#dd6b20";
      case "critical": return "#e53e3e";
    }
  };

  return (
    <div className="maps-app">
      <div className="maps-header">
        <h2>Building Map</h2>
        <div className="view-toggle">
          <button
            className={`toggle-btn ${viewMode === "map" ? "active" : ""}`}
            onClick={() => setViewMode("map")}
          >
            Map View
          </button>
          <button
            className={`toggle-btn ${viewMode === "list" ? "active" : ""}`}
            onClick={() => setViewMode("list")}
          >
            List View
          </button>
        </div>
      </div>

      <div className="maps-content">
        {viewMode === "map" ? (
          <div className="map-container">
            <div className="map-grid">
              {buildings.map((building) => (
                <div
                  key={building.id}
                  className={`building-marker ${selectedBuilding?.id === building.id ? "selected" : ""}`}
                  style={{
                    left: `${building.x}%`,
                    top: `${building.y}%`,
                    backgroundColor: getStatusColor(building.status),
                  }}
                  onClick={() => setSelectedBuilding(building)}
                >
                  <span className="marker-label">{building.id}</span>
                  <div className="marker-tooltip">
                    <strong>{building.name}</strong>
                    <span>{building.floors} floors</span>
                  </div>
                </div>
              ))}
            </div>
            <div className="map-legend">
              <div className="legend-item">
                <span className="legend-dot" style={{ background: "#38a169" }}></span>
                Normal
              </div>
              <div className="legend-item">
                <span className="legend-dot" style={{ background: "#dd6b20" }}></span>
                Warning
              </div>
              <div className="legend-item">
                <span className="legend-dot" style={{ background: "#e53e3e" }}></span>
                Critical
              </div>
            </div>
          </div>
        ) : (
          <div className="buildings-list">
            {buildings.map((building) => (
              <div
                key={building.id}
                className={`building-item ${selectedBuilding?.id === building.id ? "selected" : ""}`}
                onClick={() => setSelectedBuilding(building)}
              >
                <div
                  className="status-indicator"
                  style={{ background: getStatusColor(building.status) }}
                ></div>
                <div className="building-info">
                  <h4>{building.name}</h4>
                  <span>{building.floors} floors</span>
                </div>
                <span className="status-text" style={{ color: getStatusColor(building.status) }}>
                  {building.status}
                </span>
              </div>
            ))}
          </div>
        )}

        {selectedBuilding && (
          <div className="building-detail">
            <h3>{selectedBuilding.name}</h3>
            <div className="detail-grid">
              <div className="detail-item">
                <label>Building ID</label>
                <span>{selectedBuilding.id}</span>
              </div>
              <div className="detail-item">
                <label>Floors</label>
                <span>{selectedBuilding.floors}</span>
              </div>
              <div className="detail-item">
                <label>Status</label>
                <span style={{ color: getStatusColor(selectedBuilding.status) }}>
                  {selectedBuilding.status}
                </span>
              </div>
              <div className="detail-item">
                <label>Location</label>
                <span>Zone {selectedBuilding.x < 50 ? "West" : "East"}</span>
              </div>
            </div>
            <div className="detail-actions">
              <button className="btn-primary">View Details</button>
              <button className="btn-secondary">Create Case</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MapsApp;
