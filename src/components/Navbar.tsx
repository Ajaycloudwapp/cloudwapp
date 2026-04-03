import { useState, useEffect } from 'react';
import { FiMenu, FiX } from 'react-icons/fi';
import logoLight from '../assets/logo1.png';
import logoDark from '../assets/logo.png';
import '../styles/Navbar.css';

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [theme, setTheme] = useState("dark");

  const closeMenu = () => setIsOpen(false);


  // Sync theme with localStorage (same as ThemeToggle)
  useEffect(() => {
  const updateTheme = () => {
    const savedTheme = localStorage.getItem("theme") || "dark";
    setTheme(savedTheme);
  };

  // Initial load
  updateTheme();

  // Listen for custom event
  window.addEventListener("themeChange", updateTheme);

  return () => window.removeEventListener("themeChange", updateTheme);
}, []);

  return (
    <nav className="navbar">
      <div className="container navbar-container">

        {/* Logo */}
        <div className="navbar-brand">
          <a href="#home">
            <img
              src={theme === "dark" ? logoLight : logoDark}
              alt="Cloudwapp Technologies"
              style={{ height: '50px', width: 'auto' }}
            />
          </a>
        </div>

        {/* Menu Toggle */}
        <button className="navbar-toggle" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <FiX /> : <FiMenu />}
        </button>

        {/* Menu */}
        <ul className={`navbar-menu ${isOpen ? 'active' : ''}`}>
          <li><a href="#home" onClick={closeMenu}>Home</a></li>
          <li><a href="#services" onClick={closeMenu}>Services</a></li>
          <li><a href="#portfolio" onClick={closeMenu}>Portfolio</a></li>
          <li><a href="#process" onClick={closeMenu}>Process</a></li>
          <li><a href="#pricing" onClick={closeMenu}>Pricing</a></li>
          <li><a href="#contact" onClick={closeMenu} className="cta-link">Contact</a></li>
        </ul>

      </div>
    </nav>
  );
}

export default Navbar;