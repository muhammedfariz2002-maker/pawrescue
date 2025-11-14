import React from "react";
import "./HeroSection.css";
import { Link } from "react-router-dom";

function HeroSection() {
  return (
    <section className="hero-section">
      <div className="hero-image-container">
        <img
          src="https://wallpaperaccess.com/full/266770.jpg"
          alt="Cute Animal"
          className="hero-image"
        />

        {/* Text and button inside image */}
        <div className="hero-overlay-text">
          <h1>This is your chance to save a life</h1>
          <p>Help Us, Help Them</p>
          <Link to="/report" className="hero-button">
            Report Now
          </Link>
        </div>
      </div>

      {/* Below the hero image */}
      <div className="hero-text">
        <h2>What We Do</h2>
        <p>Protecting Voiceless Friends</p>
      </div>
    </section>
  );
}

export default HeroSection;
