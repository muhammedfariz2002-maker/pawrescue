import React, { useState } from "react";
import "./Signup.css";
import QuickLinks from "../components/QuickLinks";

function Signup() {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });

  const [status, setStatus] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    fetch("http://127.0.0.1:8000/api/user-signup/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    })
      .then((res) => {
        if (!res.ok) throw new Error("Signup failed");
        return res.json();
      })
      .then(() => {
        setStatus("Signup successful! Wait for admin approval.");
        setFormData({ username: "", email: "", password: "" });
      })
      .catch(() => {
        setStatus("Signup failed. Try again.");
      });
  };

  return (
    <>
      <section className="signup-section">
        <h2>Create an Account</h2>

        <form className="signup-form" onSubmit={handleSubmit}>
          <input
            type="text"
            name="username"
            placeholder="Username"
            value={formData.username}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            required
          />

          <button type="submit">Signup</button>

          {status && <p className="status-message">{status}</p>}
        </form>
      </section>

      <QuickLinks />
    </>
  );
}

export default Signup;
