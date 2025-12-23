import React, { Suspense, lazy } from "react";
import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import ErrorBoundary from "./components/ErrorBoundary";

// Lazy load remote microfrontends
const CasesApp = lazy(() => import("mf_cases/CasesApp"));
const MapsApp = lazy(() => import("mf_maps/MapsApp"));
const MidlSearchApp = lazy(() => import("mf_midlsearch/MidlSearchApp"));

const LoadingFallback = () => (
  <div className="loading">
    <div className="spinner"></div>
    <p>Loading module...</p>
  </div>
);

const Home = () => (
  <div className="home">
    <h1>Welcome to IBMS</h1>
    <p>Integrated Building Management System</p>
    <div className="cards">
      <NavLink to="/cases" className="card">
        <h3>Cases</h3>
        <p>Manage and track cases</p>
      </NavLink>
      <NavLink to="/maps" className="card">
        <h3>Maps</h3>
        <p>View geographic data</p>
      </NavLink>
      <NavLink to="/search" className="card">
        <h3>MIDL Search</h3>
        <p>Search across the system</p>
      </NavLink>
    </div>
  </div>
);

const App = () => {
  return (
    <BrowserRouter>
      <div className="app">
        <header className="header">
          <div className="logo">IBMS</div>
          <nav className="nav">
            <NavLink to="/" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"} end>
              Home
            </NavLink>
            <NavLink to="/cases" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
              Cases
            </NavLink>
            <NavLink to="/maps" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
              Maps
            </NavLink>
            <NavLink to="/search" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
              Search
            </NavLink>
          </nav>
        </header>

        <main className="main">
          <ErrorBoundary>
            <Suspense fallback={<LoadingFallback />}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/cases/*" element={<CasesApp />} />
                <Route path="/maps/*" element={<MapsApp />} />
                <Route path="/search/*" element={<MidlSearchApp />} />
              </Routes>
            </Suspense>
          </ErrorBoundary>
        </main>
      </div>
    </BrowserRouter>
  );
};

export default App;
