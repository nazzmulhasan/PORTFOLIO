import React, { useState } from "react";
import { experienceData } from "../data/data";
import "../styles/Sections.css";

const Experience = () => {
  const [expanded, setExpanded] = useState(1);
  return (
    <section className="section" id="experience">
      <div className="section-header">
        <span className="section-pill">⚡ Experience</span>
        <h2 className="section-title">Work History</h2>
        <p className="section-subtitle">3+ years of real-world experience building web solutions at growing companies in Dhaka, Bangladesh.</p>
      </div>
      <div className="experience-list">
        {experienceData.map((exp) => (
          <div className={`exp-item ${expanded === exp.id ? "exp-item--open" : ""}`} key={exp.id}>
            <button className="exp-header" onClick={() => setExpanded(expanded === exp.id ? null : exp.id)}>
              <div className="exp-header-left">
                <div className="exp-dot"></div>
                <div>
                  <h3 className="exp-role">{exp.role}</h3>
                  <div className="exp-meta">
                    <span className="exp-company">{exp.company}</span>
                    <span className="exp-separator">·</span>
                    <span className="exp-type">{exp.type}</span>
                    <span className="exp-separator">·</span>
                    <span className="exp-location">{exp.location}</span>
                  </div>
                </div>
              </div>
              <div className="exp-header-right">
                <span className="exp-period">{exp.period}</span>
                <svg className="exp-chevron" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ transform: expanded === exp.id ? "rotate(180deg)" : "rotate(0deg)" }}>
                  <path d="M6 9l6 6 6-6"/>
                </svg>
              </div>
            </button>
            <div className="exp-body">
              <p className="exp-description">{exp.description}</p>
              <ul className="exp-achievements">
                {exp.achievements.map((a, i) => (
                  <li key={i} className="exp-achievement">
                    <span className="ach-bullet">→</span>{a}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
