import { useState } from "react";
import { Link } from "react-router-dom";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <a href="#home" className="logo">
        Tech<span>Sphere</span>
        <b>.</b>
      </a>

      <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
        {menuOpen ? "✕" : "☰"}
      </button>

      <div className={`nav-links ${menuOpen ? "active" : ""}`}>
        <a href="#home" onClick={() => setMenuOpen(false)}>
          Home
        </a>

        <a href="#courses" onClick={() => setMenuOpen(false)}>
          Courses
        </a>

        <a href="#about" onClick={() => setMenuOpen(false)}>
          About
        </a>

        <a href="#projects" onClick={() => setMenuOpen(false)}>
          Portfolio
        </a>

        <a href="#contact" onClick={() => setMenuOpen(false)}>
          Contact
        </a>

        {/* Login Link */}
        <Link
          to="/login"
          className="mobile-login"
          onClick={() => setMenuOpen(false)}
        >
          Login
        </Link>
      </div>

      <div className="nav-actions">
        <Link to="/login" className="login-nav-btn">
          Login
        </Link>

        <Link to="/signup" className="signup-nav-btn">
          Sign Up
        </Link>

        <a href="#courses" className="nav-btn">
          Explore Courses ↗
        </a>
      </div>
    </nav>
  );
}

export default Navbar;
