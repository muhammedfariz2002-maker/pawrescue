import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
  const navigate = useNavigate();

  // Check if user is logged in
  const isLoggedIn = !!localStorage.getItem("access");

  const handleLogout = () => {
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
    navigate("/");
  };

  return (
    <nav className="navbar">
      {/* Left links */}
      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/rescued">Rescued Pets</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/team">Team</Link>

        {/* Show Reports tab only when logged in */}
        {isLoggedIn && (
          <Link to="/reports">Reports</Link>
        )}
      </div>

      {/* Right side */}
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
