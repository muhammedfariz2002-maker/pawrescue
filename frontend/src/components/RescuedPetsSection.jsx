// src/components/RescuedPetsSection.jsx
import React, { useEffect, useState } from 'react';
import './RescuedPetsSection.css';
import { Link } from 'react-router-dom';

function RescuedPetsSection({ showButton = false, limit = 3, title = "Recently Rescued Pets" }) {
  const [pets, setPets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/rescued-pets/")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch rescued pets");
        }
        return response.json();
      })
      .then((data) => {
        setPets(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching pets:", error);
        setError(error.message);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <p style={{ textAlign: "center" }}>Loading rescued pets...</p>;
  }

  if (error) {
    return <p style={{ textAlign: "center", color: "red" }}>Error: {error}</p>;
  }

  return (
    <section className="rescued-section">
      <h2 className="section-title" style={{ textAlign: 'center' }}>{title}</h2>
      <div className="pet-cards">
        {pets.slice(0, limit).map((pet) => (
          <div className="pet-card" key={pet.id}>
            <div className="pet-image-wrap">
              <img
                src={pet.photo}
                alt={pet.name}
                className="pet-image"
              />
            </div>
            <div className="pet-info">
              <h3 className="pet-name">{pet.name}</h3>
              <p className="pet-desc">{pet.rescue_story}</p>
              <p className="pet-date">
                Rescued on: {new Date(pet.rescue_date).toLocaleDateString()}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Show All button only if showButton is true */}
      {showButton && (
        <div style={{ textAlign: 'center', marginTop: '20px' }}>
          <Link to="/rescued" className="show-all-button">
            Show All
          </Link>
        </div>
      )}
    </section>
  );
}

export default RescuedPetsSection;
