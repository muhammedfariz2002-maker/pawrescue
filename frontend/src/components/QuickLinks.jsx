import React from "react";
import "./QuickLinks.css";
import { Link } from "react-router-dom";

function QuickLinks() {
  return (
    <footer className="quicklinks-section">
      <div className="quicklinks-container">
        <div className="quicklinks-left">
          <h2>Paw Rescue</h2>
          <p>Together we can give every animal a second chance at life.</p>
        </div>

        <div className="quicklinks-right">
          <h3>Quick Links</h3>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/report">Report Pet</Link></li>
            <li><Link to="/rescued">Rescued Pets</Link></li>
            <li><Link to="/contact">Contact</Link></li>
            <li><Link to="/team">Our Team</Link></li>
          </ul>
        </div>
      </div>

      <p className="footer-note">© 2025 Paw Rescue. All Rights Reserved.</p>
    </footer>
  );
}

export default QuickLinks;
