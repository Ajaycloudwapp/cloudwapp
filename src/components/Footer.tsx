import { FiGithub, FiTwitter, FiLinkedin, FiInstagram, FiPhone, FiMail, FiMapPin } from 'react-icons/fi';
import '../styles/Footer.css';

import { useState, useEffect } from 'react';
import logoLight from '../assets/logo1.png';
import logoDark from '../assets/logo.png';

function Footer() {

  const [theme, setTheme] = useState("dark");

  useEffect(() => {
    const updateTheme = () => {
      const savedTheme = localStorage.getItem("theme") || "dark";
      setTheme(savedTheme);
    };

    updateTheme();
    window.addEventListener("themeChange", updateTheme);

    return () => window.removeEventListener("themeChange", updateTheme);
  }, []);

  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-section">
              <div style={{ marginBottom: '1rem' }}>
                <img
                  src={theme === "dark" ? logoLight : logoDark}
                  alt="Cloudwapp Technologies"
                  style={{ height: '50px', marginBottom: '30px' }}
                />
              </div>
              <p>Building scalable, beautiful mobile and web applications for startups and businesses worldwide.</p>
              <div className="social-links">
                <a href="#" className="social-icon" aria-label="GitHub"><FiGithub /></a>
                <a href="#" className="social-icon" aria-label="Twitter"><FiTwitter /></a>
                <a href="#" className="social-icon" aria-label="LinkedIn"><FiLinkedin /></a>
                <a href="#" className="social-icon" aria-label="Instagram"><FiInstagram /></a>
              </div>
            </div>
            <div className="footer-section">
              <h4>Services</h4>
              <ul className="footer-links">
                <li><a href="#services">Mobile App Development</a></li>
                <li><a href="#services">Web Development</a></li>
                <li><a href="#services">UI/UX Design</a></li>
                <li><a href="#services">Custom Software</a></li>
                <li><a href="#services">Maintenance & Support</a></li>
              </ul>
            </div>
            <div className="footer-section">
              <h4>Company</h4>
              <ul className="footer-links">
                <li><a href="#about">About Us</a></li>
                <li><a href="#portfolio">Portfolio</a></li>
                <li><a href="#blog">Blog</a></li>
                <li><a href="#process">Our Process</a></li>
                <li><a href="#contact">Contact</a></li>
              </ul>
            </div>
            <div className="footer-section">
              <h4>Contact Us</h4>
              <div className="contact-info">
                <a href="tel:+919999999999" className="contact-item"><FiPhone className="icon" /><span>+91-XXX-XXX-XXXX</span></a>
                <a href="mailto:hello@cloudwapp.com" className="contact-item"><FiMail className="icon" /><span>hello@cloudwapp.com</span></a>
                <div className="contact-item"><FiMapPin className="icon" /><span>India</span></div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container footer-bottom-content">
          <p>© 2024 Cloudwapp Technologies. All rights reserved.</p>
          <div className="footer-bottom-links">
            <a href="#">Privacy Policy</a>
            <span className="separator">|</span>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </div>
      <a href="#contact" className="floating-cta">💬 Get Free Quote</a>
    </footer>
  );
}

export default Footer;
