import React from "react";
import "./AboutPage.css";
import QuickLinks from "../components/QuickLinks";

function AboutPage() {
  return (
    <>
    <section className="about-section">
      <div className="about-container">
        <h2 className="about-title">About Paw Rescue</h2>
        <p className="about-text">
          Paw Rescue is a dedicated initiative focused on rescuing and
          rehabilitating abandoned or injured animals. Our goal is to create a
          compassionate world where every animal receives the love, care, and
          safety they deserve.
        </p>
      </div>

      <div className="mission-vision">
        <div className="mv-card">
          <h3>Our Mission</h3>
          <p>
            To rescue and protect animals in need, provide them with proper
            medical care, and help them find safe and loving homes.
          </p>
        </div>

        <div className="mv-card">
          <h3>Our Vision</h3>
          <p>
            To build a community that values kindness, empathy, and responsible
            pet care — ensuring that no animal is ever left behind or
            mistreated.
          </p>
        </div>
      </div>

      <div className="values-section">
        <h3>Our Core Values</h3>
        <ul>
          <li>🐾 Compassion for all living beings</li>
          <li>🤝 Community-driven rescue efforts</li>
          <li>🌱 Sustainable and ethical practices</li>
          <li>💖 Commitment to long-term welfare</li>
        </ul>
      </div>
    </section>
<QuickLinks/>
    </>
  );
}

export default AboutPage;
