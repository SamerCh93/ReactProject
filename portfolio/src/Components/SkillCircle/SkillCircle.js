import React from 'react';
import './SkillCircle.css';

const RADIUS = 65;
const STROKE_WIDTH = 10;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;


function SkillCircle({ label, percentage }) {
  const hasValue = typeof percentage === 'number';
  const safePercentage = hasValue ? Math.max(0, Math.min(100, percentage)) : 0;
  const dashOffset = CIRCUMFERENCE - (safePercentage / 100) * CIRCUMFERENCE;

  return (
    <div className="skill-circle">
      <svg width="160" height="160" viewBox="0 0 160 160">
        {/* Background track */}
        <circle cx="80" cy="80" r={RADIUS} fill="none" stroke="#1f2937" strokeWidth={STROKE_WIDTH} />

        {/* Filled arc — stroke is the shared two-color gradient defined once in Skills.js */}
        <circle
          cx="80"
          cy="80"
          r={RADIUS}
          fill="none"
          stroke="url(#skillGradient)"
          strokeWidth={STROKE_WIDTH}
          strokeLinecap="round"
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={dashOffset}
          transform="rotate(-90 80 80)"
        />

        <text x="80" y="88" textAnchor="middle" className="skill-percentage-text">
          {hasValue ? `${percentage}%` : 'Unknown'}
        </text>
      </svg>

      <p className="skill-label">{label}</p>
    </div>
  );
}

export default SkillCircle;