import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "./AuthContext";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      setMenuOpen(false);
      navigate("/login", { replace: true });
    } catch (error) {
      console.error("Logout failed:", error.message);
      alert(error.message || "Unable to logout. Please try again.");
    }
  };

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        Tech<span>Sphere</span>
        <b>.</b>
      </Link>

      <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
        {menuOpen ? "✕" : "☰"}
      </button>

      <div className={`nav-links ${menuOpen ? "active" : ""}`}>
        <Link to="/" onClick={closeMenu}>
          Home
        </Link>

        <a href="/#courses" onClick={closeMenu}>
          Courses
        </a>

        <a href="/#about" onClick={closeMenu}>
          About
        </a>

        <a href="/#projects" onClick={closeMenu}>
          Portfolio
        </a>

        <a href="/#contact" onClick={closeMenu}>
          Contact
        </a>

        <button className="mobile-login" onClick={handleLogout}>
          Logout
        </button>
      </div>

      <div className="nav-actions">
        {user && <span className="nav-user">Hi, {user.name}</span>}

        <button className="login-nav-btn" onClick={handleLogout}>
          Logout
        </button>

        <Link to="/#courses" className="nav-btn">
          Explore Courses ↗
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
