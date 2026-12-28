import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './Header.css';

function Header({ logoText }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  function goTo(path) {
    navigate(path);
    setMenuOpen(false); // closes the mobile menu after a click
  }

  function isActive(path) {
    return location.pathname === path;
  }

  function handleConnectClick() {
    if (location.pathname === '/') {
      const target = document.getElementById('subscribe-section');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    } else {
      // Navigate to Home first; Home.js watches for this state and scrolls once it has rendered
      navigate('/', { state: { scrollTo: 'subscribe-section' } });
    }
    setMenuOpen(false);
  }

  return (
    <header className="site-header">
      <div className="header-container">
        <button type="button" className="header-logo">{logoText}</button>

        <nav className={menuOpen ? 'header-nav open' : 'header-nav'}>
          <button
            type="button"
            className={isActive('/') ? 'nav-item active' : 'nav-item'}
            onClick={() => goTo('/')}
          >
            Home
          </button>
          <button
            type="button"
            className={isActive('/skills') ? 'nav-item active' : 'nav-item'}
            onClick={() => goTo('/skills')}
          >
            Skills
          </button>
          <button
            type="button"
            className={isActive('/projects') ? 'nav-item active' : 'nav-item'}
            onClick={() => goTo('/projects')}
          >
            Projects
          </button>


          <div className="header-socials">
            <a href="https://www.linkedin.com/in/chalhoubsamer/" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="LinkedIn">
              <i className="fa-brands fa-linkedin-in"></i>
            </a>
            <a href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="Facebook">
              <i className="fa-brands fa-facebook-f"></i>
            </a>
            <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="Instagram">
              <i className="fa-brands fa-instagram"></i>
            </a>
          </div>


          <button type="button" className="connect-btn" onClick={handleConnectClick}>
            Let's Connect
          </button>
        </nav>

        <button
          type="button"
          className={menuOpen ? 'menu-toggle open' : 'menu-toggle'}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </header>
  );
}

export default Header;