import React, { useEffect, useState } from "react";
import "./Testimonials.css";

function Testimonials() {
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/testimonials/")
      .then((response) => {
        if (!response.ok) throw new Error("Failed to fetch testimonials");
        return response.json();
      })
      .then((data) => {
        setTestimonials(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching testimonials:", err);
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <p style={{ textAlign: "center" }}>Loading testimonials...</p>;
  if (error) return <p style={{ textAlign: "center", color: "red" }}>Error: {error}</p>;

  return (
    <section className="testimonials-section">
      <h2 className="testimonials-heading">What People Say About Us</h2>

      <div className="testimonials-carousel">
        {testimonials.map((t) => (
          <div key={t.id} className="testimonial-card">
            <p className="testimonial-feedback">“{t.story}”</p>
            <p className="testimonial-name">— {t.author_name}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Testimonials;
