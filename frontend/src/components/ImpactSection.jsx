import React from 'react';
import './ImpactSection.css';

function ImpactSection() {
  return (
    <section className="impact-section">
      <div className="impact-container">
        <div className="impact-image">
          <img 
            src="https://d1jyxxz9imt9yb.cloudfront.net/article/3906/meta_facebook_image/regular/North-Complex-Fire-rescued-dog.JPEG" 
            alt="Rescued Animal"
          />
        </div>
        <div className="impact-text">
          <h2>Together we have made a difference</h2>
          <p>100+ rescued animals and counting!</p>
        </div>
      </div>
    </section>
  );
}

export default ImpactSection;
