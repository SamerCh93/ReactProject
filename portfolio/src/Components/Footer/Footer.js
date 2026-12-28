import React from 'react';
import './Footer.css';

function Footer({ logoText }) {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="footer-top">
        <span className="footer-logo">{logoText}</span>

        <div className="footer-socials">
          <a href="https://www.linkedin.com/in/chalhoubsamer/" target="_blank" rel="noopener noreferrer" className="footer-social-icon" aria-label="LinkedIn">
            <i className="fa-brands fa-linkedin-in"></i>
          </a>
          <a href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer" className="footer-social-icon" aria-label="Facebook">
            <i className="fa-brands fa-facebook-f"></i>
          </a>
          <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer" className="footer-social-icon" aria-label="Instagram">
            <i className="fa-brands fa-instagram"></i>
          </a>
        </div>
      </div>

      <p className="footer-copyright">
        Copyright &copy; {year} Techfolio
      </p>
    </footer>
  );
}

export default Footer;