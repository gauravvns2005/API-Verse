import React from "react";
import "./Featured.css";
import { FaBolt, FaSearch, FaMobileAlt } from "react-icons/fa";
import { SiReact } from "react-icons/si";

const Featured = () => {
  return (
    <div className="feature">
      <h2 className="feature-title">Why ApiVerse?</h2>
      <p className="feature-sub">Built with modern tech for speed and simplicity.</p>

      <div className="feature-grid">
        <div className="feature-card">
          <FaBolt className="feature-icon" />
          <h3>Fast API Fetch</h3>
          <p>Instant data loading from live APIs.</p>
        </div>

        <div className="feature-card">
          <FaSearch className="feature-icon" />
          <h3>Smart Search</h3>
          <p>Search cities, movies & products easily.</p>
        </div>

        <div className="feature-card">
          <FaMobileAlt className="feature-icon" />
          <h3>Responsive Design</h3>
          <p>Works smoothly on all devices.</p>
        </div>

        <div className="feature-card">
          <SiReact className="feature-icon" />
          <h3>React Powered</h3>
          <p>Built using modern React architecture.</p>
        </div>
      </div>
    </div>
  );
};

export default Featured;
