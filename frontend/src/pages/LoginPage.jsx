import React, { useState } from "react";
import "./Login.css";
import QuickLinks from "../components/QuickLinks";
import { useNavigate } from "react-router-dom";



function Login() {
    const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [status, setStatus] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    fetch("http://127.0.0.1:8000/api/token/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ username, password }),
    })
      .then((res) => {
        if (!res.ok) {
          throw new Error("Invalid username or password");
        }
        return res.json();
      })
      .then((data) => {
        console.log("TOKEN RESPONSE:", data);

        // save tokens
        localStorage.setItem("access", data.access);
        localStorage.setItem("refresh", data.refresh);

        setStatus("Login successful!");
        navigate("/");
      })
      .catch(() => {
        setStatus("Invalid login. Try again.");
      });
  };

  return (
    <>
      <section className="login-section">
        <h2>Login</h2>

        <form className="login-form" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit">Login</button>

          {status && <p className="status">{status}</p>}
        </form>
      </section>

      {/* Quick Links under the page */}
      <QuickLinks />
    </>
  );
}

export default Login;
