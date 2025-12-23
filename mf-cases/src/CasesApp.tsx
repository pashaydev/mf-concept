import React, { useState } from "react";
import "./styles.css";

interface Case {
  id: string;
  title: string;
  status: "open" | "in-progress" | "closed";
  priority: "low" | "medium" | "high";
  createdAt: string;
}

const mockCases: Case[] = [
  { id: "CASE-001", title: "HVAC Malfunction in Building A", status: "open", priority: "high", createdAt: "2024-01-15" },
  { id: "CASE-002", title: "Elevator Maintenance Required", status: "in-progress", priority: "medium", createdAt: "2024-01-14" },
  { id: "CASE-003", title: "Parking Lot Lighting Issue", status: "closed", priority: "low", createdAt: "2024-01-10" },
  { id: "CASE-004", title: "Fire Alarm System Check", status: "open", priority: "high", createdAt: "2024-01-16" },
  { id: "CASE-005", title: "Water Leak in Basement", status: "in-progress", priority: "high", createdAt: "2024-01-12" },
];

const CasesApp: React.FC = () => {
  const [filter, setFilter] = useState<string>("all");
  const [selectedCase, setSelectedCase] = useState<Case | null>(null);

  const filteredCases = filter === "all"
    ? mockCases
    : mockCases.filter(c => c.status === filter);

  const getStatusColor = (status: Case["status"]) => {
    switch (status) {
      case "open": return "#e53e3e";
      case "in-progress": return "#dd6b20";
      case "closed": return "#38a169";
    }
  };

  const getPriorityBadge = (priority: Case["priority"]) => {
    const colors = {
      low: "#718096",
      medium: "#dd6b20",
      high: "#e53e3e",
    };
    return (
      <span className="priority-badge" style={{ background: colors[priority] }}>
        {priority}
      </span>
    );
  };

  return (
    <div className="cases-app">
      <div className="cases-header">
        <h2>Case Management</h2>
        <div className="filter-buttons">
          {["all", "open", "in-progress", "closed"].map((f) => (
            <button
              key={f}
              className={`filter-btn ${filter === f ? "active" : ""}`}
              onClick={() => setFilter(f)}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="cases-content">
        <div className="cases-list">
          {filteredCases.map((caseItem) => (
            <div
              key={caseItem.id}
              className={`case-card ${selectedCase?.id === caseItem.id ? "selected" : ""}`}
              onClick={() => setSelectedCase(caseItem)}
            >
              <div className="case-header">
                <span className="case-id">{caseItem.id}</span>
                {getPriorityBadge(caseItem.priority)}
              </div>
              <h3 className="case-title">{caseItem.title}</h3>
              <div className="case-footer">
                <span
                  className="case-status"
                  style={{ color: getStatusColor(caseItem.status) }}
                >
                  ● {caseItem.status}
                </span>
                <span className="case-date">{caseItem.createdAt}</span>
              </div>
            </div>
          ))}
        </div>

        {selectedCase && (
          <div className="case-detail">
            <h3>{selectedCase.title}</h3>
            <div className="detail-row">
              <strong>ID:</strong> {selectedCase.id}
            </div>
            <div className="detail-row">
              <strong>Status:</strong>
              <span style={{ color: getStatusColor(selectedCase.status) }}>
                {selectedCase.status}
              </span>
            </div>
            <div className="detail-row">
              <strong>Priority:</strong> {selectedCase.priority}
            </div>
            <div className="detail-row">
              <strong>Created:</strong> {selectedCase.createdAt}
            </div>
            <div className="detail-actions">
              <button className="btn-primary">Update Status</button>
              <button className="btn-secondary">Add Comment</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CasesApp;
