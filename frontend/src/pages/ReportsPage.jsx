// src/pages/ReportsPage.jsx
import React, { useEffect, useState } from "react";
import QuickLinks from "../components/QuickLinks";
import "./ReportsPage.css";

function ReportsPage() {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/abandoned-pet-reports/")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch reports");
        return res.json();
      })
      .then((data) => {
        // filter only 'new' status reports
        const newReports = data.filter((r) => r.status === "new");
        setReports(newReports);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <p style={{ textAlign: "center" }}>Loading reports...</p>;
  if (error) return <p style={{ textAlign: "center", color: "red" }}>{error}</p>;

  return (
    <>
      <section className="reports-section">
        <h2 className="reports-title">New Abandoned Pet Reports</h2>
        <div className="reports-grid">
          {reports.map((report) => (
            <div key={report.id} className="report-card">
              {report.photo && (
                <div className="report-image-wrap">
                  <img
                    src={`http://127.0.0.1:8000/media/abandoned_pets/${report.photo.split('/').pop()}`}
                    alt={report.pet_type}
                    className="report-image"
                  />
                </div>
              )}
              <div className="report-info">
                <p><strong>Pet Type:</strong> {report.pet_type}</p>
                <p><strong>Location:</strong> {report.location}</p>
                <p><strong>Reported by:</strong> {report.reporter_name}</p>
                <p><strong>Description:</strong> {report.description}</p>
                <p><strong>Date:</strong> {new Date(report.report_date).toLocaleDateString()}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
      <QuickLinks />
    </>
  );
}

export default ReportsPage;
