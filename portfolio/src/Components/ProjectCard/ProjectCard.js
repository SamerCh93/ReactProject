import React from 'react';
import './ProjectCard.css';

function ProjectCard({ image, title, category, link }) {
  return (
    <div className="project-card">
      <img src={image} alt={title} className="project-image" />
      <div className="project-overlay">
        <a
          href={link || '#'}
          target="_blank"
          rel="noopener noreferrer"
          className="project-title-link"
        >
          {title}
        </a>
        <p className="project-category">{category}</p>
      </div>
    </div>
  );
}

export default ProjectCard;