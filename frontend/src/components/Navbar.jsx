import React from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
  return (
    <nav className="navbar">
      {/* Left/center links */}
      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/rescued">Rescued Pets</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/team">Team</Link>
      </div>

      {/* Right side login/signup */}
      <div className="nav-auth">
        <Link to="/login" className="auth-button">Login</Link>
        <Link to="/signup" className="auth-button">Signup</Link>
      </div>
    </nav>
  );
}

export default Navbar;
