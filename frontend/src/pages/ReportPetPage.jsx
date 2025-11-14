// src/pages/ReportPet.jsx
import React, { useState } from "react";
import "./ReportPet.css";
import QuickLinks from "../components/QuickLinks";

function ReportPet() {
  const [formData, setFormData] = useState({
    reporter_name: "",
    reporter_email: "",
    reporter_phone: "",
    pet_type: "",
    description: "",
    photo: null,
    location: "",
  });

  const [previewSrc, setPreviewSrc] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState(null);
  const [errorMsg, setErrorMsg] = useState(null);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (files) {
      const file = files[0];
      setFormData((prev) => ({ ...prev, [name]: file }));
      if (file) {
        const reader = new FileReader();
        reader.onload = () => setPreviewSrc(reader.result);
        reader.readAsDataURL(file);
      } else {
        setPreviewSrc(null);
      }
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const resetForm = () => {
    setFormData({
      reporter_name: "",
      reporter_email: "",
      reporter_phone: "",
      pet_type: "",
      description: "",
      photo: null,
      location: "",
    });
    setPreviewSrc(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setSuccessMsg(null);
    setErrorMsg(null);

    try {
      const payload = new FormData();
      payload.append("reporter_name", formData.reporter_name);
      payload.append("reporter_email", formData.reporter_email);
      payload.append("reporter_phone", formData.reporter_phone);
      payload.append("pet_type", formData.pet_type);
      payload.append("description", formData.description);
      payload.append("location", formData.location);
      if (formData.photo) {
        payload.append("photo", formData.photo);
      }

      const res = await fetch("http://127.0.0.1:8000/api/abandoned-pet-reports/", {
        method: "POST",
        body: payload,
        // DO NOT set Content-Type header — browser will set multipart boundary
        // credentials: 'include' // only if you need cookies / session auth (and CORS allows it)
      });

      if (!res.ok) {
        const text = await res.text().catch(() => null);
        throw new Error(text || `Server responded with ${res.status}`);
      }

      const data = await res.json();
      setSuccessMsg("Report submitted successfully. Thank you!");
      resetForm();
    } catch (err) {
      console.error("Submit error:", err);
      setErrorMsg("Failed to submit report. Try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
    <section className="report-pet-section">
      <h2 className="report-pet-title">Report an Abandoned Pet</h2>

      {successMsg && <div className="success-msg">{successMsg}</div>}
      {errorMsg && <div className="error-msg">{errorMsg}</div>}

      <form className="report-pet-form" onSubmit={handleSubmit}>
        <label>
          Your Name:
          <input
            type="text"
            name="reporter_name"
            value={formData.reporter_name}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Your Email:
          <input
            type="email"
            name="reporter_email"
            value={formData.reporter_email}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Phone (optional):
          <input
            type="text"
            name="reporter_phone"
            value={formData.reporter_phone}
            onChange={handleChange}
          />
        </label>

        <label>
          Pet Type/Species:
          <input
            type="text"
            name="pet_type"
            value={formData.pet_type}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Location Found:
          <input
            type="text"
            name="location"
            value={formData.location}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Short Story / Description:
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows="4"
            required
          />
        </label>

        <label>
          Upload Photo (optional):
          <input
            type="file"
            name="photo"
            accept="image/*"
            onChange={handleChange}
          />
        </label>

        {previewSrc && (
          <div style={{ textAlign: "center", marginTop: 8 }}>
            <img
              src={previewSrc}
              alt="preview"
              style={{ maxWidth: "220px", maxHeight: "180px", borderRadius: 8 }}
            />
          </div>
        )}

        <button type="submit" className="submit-btn" disabled={submitting}>
          {submitting ? "Submitting..." : "Submit Report"}
        </button>
      </form>
    </section>
        <QuickLinks/>
    </>
  );
}

export default ReportPet;
