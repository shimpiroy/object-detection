import { useState } from "react";
import Home from "./pages/Home";
import LiveCamera from "./pages/LiveCamera";
import UploadVideo from "./pages/UploadVideo";

export default function App() {
  const [view, setView] = useState("home");

  return (
    <div className="app-shell">
      {/* Premium Glassmorphic Navbar */}
      <nav className="app-navbar">
        <div className="logo-section">
          <div className="logo-icon">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2.5}
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z"
              />
            </svg>
          </div>
          <span className="logo-text">AetherDetect</span>
        </div>
        
        <div className="nav-buttons">
          <button
            className={`nav-tab ${view === "home" ? "active" : ""}`}
            onClick={() => setView("home")}
          >
            Home
          </button>
          <button
            className={`nav-tab ${view === "live" ? "active" : ""}`}
            onClick={() => setView("live")}
          >
            Live Camera
          </button>
          <button
            className={`nav-tab ${view === "upload" ? "active" : ""}`}
            onClick={() => setView("upload")}
          >
            Upload Video
          </button>
        </div>
      </nav>

      {/* Main Content Area */}
      {view === "home" && <Home setView={setView} />}
      {view === "live" && <LiveCamera />}
      {view === "upload" && <UploadVideo />}
    </div>
  );
}
