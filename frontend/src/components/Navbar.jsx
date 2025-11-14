import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
  const navigate = useNavigate();

  const isLoggedIn = localStorage.getItem("auth") === "true";

  const handleLogout = () => {
    localStorage.removeItem("auth");
    // optionally remove tokens too, if you store them:
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
    navigate("/"); 
    // force a reload so other components update immediately (optional):
    // window.location.reload();
  };

  return (
    <nav className="navbar">
      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/rescued">Rescued Pets</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/team">Team</Link>

        {isLoggedIn && <Link to="/reports">Reports</Link>}
      </div>

      <div className="nav-auth">
        {!isLoggedIn ? (
          <>
            <Link to="/login" className="auth-button">Login</Link>
            <Link to="/signup" className="auth-button">Signup</Link>
          </>
        ) : (
          <button onClick={handleLogout} className="auth-button logout-btn">
            Logout
          </button>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
