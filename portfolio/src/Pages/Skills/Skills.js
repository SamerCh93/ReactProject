import React, { useState } from 'react';
import SkillCircle from '../../Components/SkillCircle/SkillCircle';
import './Skills.css';


const skills = [
  { id: 1, label: 'Frontend', percentage: 90 },
  { id: 2, label: 'Backend', percentage: 90 },
  { id: 3, label: 'SQL', percentage: 85 },
  { id: 4, label: 'Excel', percentage: 85 },
  { id: 5, label: 'Reporting & Dashboards', percentage: 80 },
  { id: 6, label: 'Sales', percentage: 90 }
];

const VISIBLE_COUNT = 3;

function Skills() {
  const [startIndex, setStartIndex] = useState(0);

  function getVisibleSkills() {
    const visible = [];
    for (let i = 0; i < VISIBLE_COUNT; i++) {
      const index = (startIndex + i) % skills.length;
      visible.push(skills[index]);
    }
    return visible;
  }

  function handlePrev() {
    setStartIndex((prev) => (prev - 1 + skills.length) % skills.length);
  }

  function handleNext() {
    setStartIndex((prev) => (prev + 1) % skills.length);
  }

  const visibleSkills = getVisibleSkills();

  return (
    <main className="skills-page">

      <svg width="0" height="0" style={{ position: 'absolute' }}>
        <defs>
          <linearGradient id="skillGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1e3a8a" />
            <stop offset="100%" stopColor="#38bdf8" />
          </linearGradient>
        </defs>
      </svg>

      <h1 className="skills-title">Skills</h1>

      {/* Unknown — fill this in with your own line when ready */}
      <p className="skills-subtitle">You Can See My Skills Here.</p>

      <div className="skills-carousel">
        <button type="button" className="carousel-arrow" onClick={handlePrev} aria-label="Previous skill">
          ‹
        </button>

        <div className="skills-row">
          {visibleSkills.map((skill) => (
            <SkillCircle key={skill.id} label={skill.label} percentage={skill.percentage} />
          ))}
        </div>

        <button type="button" className="carousel-arrow" onClick={handleNext} aria-label="Next skill">
          ›
        </button>
      </div>
    </main>
  );
}

export default Skills;