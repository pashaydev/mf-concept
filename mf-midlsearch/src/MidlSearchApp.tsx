import React, { useState, useMemo } from "react";
import "./styles.css";

interface SearchResult {
  id: string;
  type: "case" | "building" | "document" | "user";
  title: string;
  description: string;
  metadata: string;
}

const mockData: SearchResult[] = [
  { id: "1", type: "case", title: "CASE-001: HVAC Malfunction", description: "Building A - Floor 3", metadata: "Created: Jan 15, 2024" },
  { id: "2", type: "building", title: "Building A", description: "Main headquarters - 12 floors", metadata: "Zone: West" },
  { id: "3", type: "document", title: "Maintenance Report Q4", description: "Quarterly maintenance summary", metadata: "Updated: Jan 10, 2024" },
  { id: "4", type: "case", title: "CASE-005: Water Leak", description: "Building D - Basement", metadata: "Created: Jan 12, 2024" },
  { id: "5", type: "user", title: "John Smith", description: "Facility Manager", metadata: "Department: Operations" },
  { id: "6", type: "building", title: "Building C", description: "Research facility - 15 floors", metadata: "Zone: East" },
  { id: "7", type: "document", title: "Safety Guidelines 2024", description: "Updated safety protocols", metadata: "Updated: Jan 1, 2024" },
  { id: "8", type: "case", title: "CASE-004: Fire Alarm Check", description: "Building B - All floors", metadata: "Created: Jan 16, 2024" },
  { id: "9", type: "user", title: "Sarah Johnson", description: "Security Lead", metadata: "Department: Security" },
  { id: "10", type: "building", title: "Building E", description: "Storage facility - 10 floors", metadata: "Zone: East" },
];

const MidlSearchApp: React.FC = () => {
  const [query, setQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState<string>("all");
  const [selectedResult, setSelectedResult] = useState<SearchResult | null>(null);

  const filteredResults = useMemo(() => {
    let results = mockData;

    if (query.trim()) {
      const lowerQuery = query.toLowerCase();
      results = results.filter(
        (r) =>
          r.title.toLowerCase().includes(lowerQuery) ||
          r.description.toLowerCase().includes(lowerQuery)
      );
    }

    if (typeFilter !== "all") {
      results = results.filter((r) => r.type === typeFilter);
    }

    return results;
  }, [query, typeFilter]);

  const getTypeIcon = (type: SearchResult["type"]) => {
    switch (type) {
      case "case": return "📋";
      case "building": return "🏢";
      case "document": return "📄";
      case "user": return "👤";
    }
  };

  const getTypeColor = (type: SearchResult["type"]) => {
    switch (type) {
      case "case": return "#e53e3e";
      case "building": return "#3182ce";
      case "document": return "#38a169";
      case "user": return "#805ad5";
    }
  };

  const typeCounts = useMemo(() => {
    const counts: Record<string, number> = { all: mockData.length };
    mockData.forEach((r) => {
      counts[r.type] = (counts[r.type] || 0) + 1;
    });
    return counts;
  }, []);

  return (
    <div className="search-app">
      <div className="search-header">
        <h2>MIDL Search</h2>
        <p className="search-subtitle">Search across cases, buildings, documents, and users</p>
      </div>

      <div className="search-box">
        <span className="search-icon">🔍</span>
        <input
          type="text"
          placeholder="Search everything..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="search-input"
        />
        {query && (
          <button className="clear-btn" onClick={() => setQuery("")}>
            ✕
          </button>
        )}
      </div>

      <div className="type-filters">
        {["all", "case", "building", "document", "user"].map((type) => (
          <button
            key={type}
            className={`type-filter ${typeFilter === type ? "active" : ""}`}
            onClick={() => setTypeFilter(type)}
          >
            {type === "all" ? "All" : type.charAt(0).toUpperCase() + type.slice(1)}s
            <span className="count">{typeCounts[type] || 0}</span>
          </button>
        ))}
      </div>

      <div className="search-content">
        <div className="results-list">
          {filteredResults.length === 0 ? (
            <div className="no-results">
              <span className="no-results-icon">🔍</span>
              <h3>No results found</h3>
              <p>Try adjusting your search or filters</p>
            </div>
          ) : (
            filteredResults.map((result) => (
              <div
                key={result.id}
                className={`result-item ${selectedResult?.id === result.id ? "selected" : ""}`}
                onClick={() => setSelectedResult(result)}
              >
                <div
                  className="result-icon"
                  style={{ background: getTypeColor(result.type) }}
                >
                  {getTypeIcon(result.type)}
                </div>
                <div className="result-content">
                  <h4>{result.title}</h4>
                  <p>{result.description}</p>
                  <span className="result-meta">{result.metadata}</span>
                </div>
                <span
                  className="result-type"
                  style={{ color: getTypeColor(result.type) }}
                >
                  {result.type}
                </span>
              </div>
            ))
          )}
        </div>

        {selectedResult && (
          <div className="result-detail">
            <div
              className="detail-header"
              style={{ borderColor: getTypeColor(selectedResult.type) }}
            >
              <span
                className="detail-icon"
                style={{ background: getTypeColor(selectedResult.type) }}
              >
                {getTypeIcon(selectedResult.type)}
              </span>
              <div>
                <h3>{selectedResult.title}</h3>
                <span className="detail-type">{selectedResult.type}</span>
              </div>
            </div>
            <div className="detail-body">
              <div className="detail-row">
                <label>Description</label>
                <span>{selectedResult.description}</span>
              </div>
              <div className="detail-row">
                <label>Metadata</label>
                <span>{selectedResult.metadata}</span>
              </div>
              <div className="detail-row">
                <label>ID</label>
                <span>{selectedResult.id}</span>
              </div>
            </div>
            <div className="detail-actions">
              <button className="btn-primary">Open</button>
              <button className="btn-secondary">Copy Link</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MidlSearchApp;
