import React, { useState, useRef, useEffect } from 'react';
import {useNavigate } from 'react-router-dom';
import ProjectCard from '../../Components/ProjectCard/ProjectCard';
import './Projects.css';


const projects = [
  { id: 1, image: '/ProjectOne.png', title: 'Creative Agency Website', category: 'HTML & CSS Development',link: 'https://whimsical-platypus-55d4f4.netlify.app/' },
  { id: 2, image: '/ProjectTwo.png', title: 'Furniture Store Website', category: 'HTML & CSS Development',link: 'https://jolly-malasada-44c41d.netlify.app/#' },
  { id: 3, image: '/ProjectThree.png', title: 'Electronics Store Website', category: 'JavaScript Development',link: 'https://jazzy-biscuit-2a180a.netlify.app/' },
  { id: 4, image: '/ProjectFour.png', title: 'Shopping Store Website', category: 'React Development',link: 'https://celadon-bienenstitch-784ff7.netlify.app/' },
  { id: 5, image: '/ProjectFive.png', title: 'Portfolio Website', category: 'React Development',link: null },
  { id: 6, image: '/ProjectSix.png', title: 'Data Analytics Dashboard', category: 'Business Intelligence & Data Reporting' }
];

const TABS = ['1st Section', '2nd Section', '3rd Section'];

function Projects() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState(0);

  /* --- Scroll-reveal for the contact illustration (2nd Section) --- */
  const imageRef = useRef(null);
  const [imageVisible, setImageVisible] = useState(false);

  useEffect(() => {
    const node = imageRef.current;
    if (!node) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setImageVisible(entry.isIntersecting);
      },
      { threshold: 0.3 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [activeTab]); // re-attaches whenever the 2nd Section is switched into view

  /* --- Contact form (controlled inputs) --- */
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    message: ''
  });

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    navigate('/projects');
  }

  return (
    <main className="projects-page">
      <h1 className="projects-title">My Project</h1>


      <p className="projects-subtitle">I'm Samer, based in Beirut, Lebanon. Feel free to explore my projects and discover what I've been working on!</p>

      <div className="section-tabs">
        {TABS.map((tabLabel, index) => (
          <button
            key={tabLabel}
            type="button"
            className={activeTab === index ? 'tab-btn active' : 'tab-btn'}
            onClick={() => setActiveTab(index)}
          >
            {tabLabel}
          </button>
        ))}
      </div>

      {/* 1st Section */}
      {activeTab === 0 && (
        <div className="projects-grid">
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              image={project.image}
              title={project.title}
              category={project.category}
              link={project.link}
            />
          ))}
        </div>
      )}

      {/* 2nd Section */}
      {activeTab === 1 && (
        <div className="contact-section">
          <div ref={imageRef} className="contact-image-wrapper">
  <div className={imageVisible ? 'contact-image-inner visible' : 'contact-image-inner'}>
    <img
      src="/ProjectsPhoto.png"
      alt="Get in touch"
      className="contact-image"
    />
  </div>
</div>
        

          <div className="contact-form-wrapper">
            <h2 className="contact-title">Get In Touch</h2>

            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <input
                  type="text"
                  name="firstName"
                  placeholder="First Name"
                  value={formData.firstName}
                  onChange={handleChange}
                  className="form-input"
                />
                <input
                  type="text"
                  name="lastName"
                  placeholder="Last Name"
                  value={formData.lastName}
                  onChange={handleChange}
                  className="form-input"
                />
              </div>

              <div className="form-row">
                <input
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  value={formData.email}
                  onChange={handleChange}
                  className="form-input"
                />
                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone No."
                  value={formData.phone}
                  onChange={handleChange}
                  className="form-input"
                />
              </div>

              <textarea
                name="message"
                placeholder="Message"
                value={formData.message}
                onChange={handleChange}
                className="form-textarea"
                rows="5"
              ></textarea>

              <button type="submit" className="send-btn">
                Send
              </button>
            </form>
          </div>
        </div>
      )}

      {/* 3rd Section */}
      {activeTab === 2 && (
        <div className="about-text-section">
          <p className="about-text">I have a multidisciplinary background in Biomedical Engineering, Business Intelligence, and Software Implementation, combined with entrepreneurial experience in the travel and tourism industry. My professional journey has given me exposure to healthcare technology, data management, reporting, and business operations. I’m now focused on expanding my skills in software development, data, and AI to build practical solutions that connect technology with real-world needs.</p>
        </div>
      )}
    </main>
  );
}

export default Projects;