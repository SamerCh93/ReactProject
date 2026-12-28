import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Footer from '../../Components/Footer/Footer';
import SubscribeSection from '../../Components/SubscribeSection/SubscribeSection';
import './Home.css';

const PREFIX = "Hi! I'm Samer Chalhoub, ";
const ROLES = ['Biomedical Engineer.'];

const TYPING_SPEED = 70;          // ms per character while typing
const DELETING_SPEED = 40;        // ms per character while deleting
const PAUSE_AFTER_TYPING = 1500;  // ms to wait once the full line is typed
const PAUSE_AFTER_DELETING = 300; // ms to wait once deleted back to the comma

function Home() {
  const navigate = useNavigate();
  const location = useLocation();
  const [displayedText, setDisplayedText] = useState(''); // starts empty — types the whole line from scratch
  const [roleIndex, setRoleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const fullText = PREFIX + ROLES[roleIndex];
    let timeoutId;

    if (!isDeleting && displayedText.length < fullText.length) {
      // Typing forward, character by character
      timeoutId = setTimeout(() => {
        setDisplayedText(fullText.slice(0, displayedText.length + 1));
      }, TYPING_SPEED);
    } else if (!isDeleting && displayedText.length === fullText.length) {
      // Fully typed — pause before deleting
      timeoutId = setTimeout(() => {
        setIsDeleting(true);
      }, PAUSE_AFTER_TYPING);
    } else if (isDeleting && displayedText.length > PREFIX.length) {
      // Deleting — stops once it reaches the comma, never touches the static prefix
      timeoutId = setTimeout(() => {
        setDisplayedText(fullText.slice(0, displayedText.length - 1));
      }, DELETING_SPEED);
    } else if (isDeleting && displayedText.length === PREFIX.length) {
      // Back at the comma — pause, then move to the next role and type forward again
      timeoutId = setTimeout(() => {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % ROLES.length);
      }, PAUSE_AFTER_DELETING);
    }

    return () => clearTimeout(timeoutId);
  }, [displayedText, isDeleting, roleIndex]);

  useEffect(() => {
    if (location.state && location.state.scrollTo) {
      const targetId = location.state.scrollTo;
      // Small delay so Home has fully rendered before we try to scroll to the target
      const timer = setTimeout(() => {
        const target = document.getElementById(targetId);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [location.state]);


  return (
    <>
      <main className="home-hero">
        <div className="hero-container">
          <div className="hero-text">
            <button
              type="button"
              className="welcome-badge"
              onClick={() => navigate('/projects')}
            >
              Welcome All In My Portfolio
            </button>

            <h1 className="hero-heading">
              {displayedText}
              <span className="typing-cursor">|</span>
            </h1>

            <p className="hero-subtitle">Hello Everyone! I'm an engineer with a strong foundation and experience across business intelligence, software implementation, and entrepreneurship. I'm passionate about building innovative solutions through software development, data, and AI.</p>

            <button
              type="button"
              className="lets-connect"
              onClick={() => navigate('/projects')}
            >
              Let's Connect <span className="connect-arrow">→</span>
            </button>
          </div>

          <div className="hero-image-wrapper">
            <img
              src="/HomePhoto.png"
              alt="Hero visual"
              className="hero-image"
            />
          </div>
        </div>
      </main>

      <SubscribeSection />
      <Footer logoText="Techfolio" />

    </>

  );
}

export default Home;















