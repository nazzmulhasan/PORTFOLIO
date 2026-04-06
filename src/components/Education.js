import React from "react";
import { educationData } from "../data/data";
import "../styles/Sections.css";

const Education = () => (
  <section className="section" id="education">
    <div className="section-header">
      <span className="section-pill">📚 Education</span>
      <h2 className="section-title">Academic Background</h2>
      <p className="section-subtitle">The academic foundation that powers every line of code and every design decision.</p>
    </div>
    <div className="education-timeline">
      {educationData.map((edu) => (
        <div className="edu-card" key={edu.id}>
          <div className="edu-card-accent"></div>
          <div className="edu-card-content">
            <div className="edu-header">
              <div>
                <h3 className="edu-degree">{edu.degree}</h3>
                <p className="edu-institution">{edu.institution}</p>
              </div>
              <div className="edu-meta-right">
                <span className="edu-period">{edu.period}</span>
                {edu.gpa && <span className="edu-gpa">{edu.gpa}</span>}
              </div>
            </div>
            <p className="edu-description">{edu.description}</p>
          </div>
        </div>
      ))}
    </div>
  </section>
);

export default Education;
