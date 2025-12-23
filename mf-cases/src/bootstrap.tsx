import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import CasesApp from "./CasesApp";
import "./styles.css";

const container = document.getElementById("root");
if (container) {
  const root = createRoot(container);
  root.render(
    <React.StrictMode>
      <BrowserRouter>
        <div style={{ padding: "2rem" }}>
          <h1>Cases (Standalone Mode)</h1>
          <CasesApp />
        </div>
      </BrowserRouter>
    </React.StrictMode>
  );
}
