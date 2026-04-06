import React from "react";
import { skillsData } from "../data/data";
import "../styles/Sections.css";

const SkillTagList = ({ items }) => (
  <div className="skill-tags">
    {items.map((s) => (
      <span key={s.name} className="skill-tag-item">
        <span className="skill-tag-dot"></span>
        {s.name}
      </span>
    ))}
  </div>
);

const Skills = () => (
  <section className="section" id="skills">
    <div className="section-header">
      <span className="section-pill">🛠 Skills</span>
      <h2 className="section-title">Technical Expertise</h2>
      <p className="section-subtitle">Full-stack toolkit across WordPress, modern frontend frameworks, and PHP backend development.</p>
    </div>
    <div className="skills-grid">
      <div className="skills-col">
        <h4 className="skills-col-title"><span className="skills-col-icon">🌐</span> WordPress Stack</h4>
        <SkillTagList items={skillsData.wordpress} />
      </div>
      <div className="skills-col">
        <h4 className="skills-col-title"><span className="skills-col-icon">⚛️</span> Frontend</h4>
        <SkillTagList items={skillsData.frontend} />
      </div>
      <div className="skills-col">
        <h4 className="skills-col-title"><span className="skills-col-icon">🗄️</span> Backend</h4>
        <SkillTagList items={skillsData.backend} />
      </div>
    </div>
    <div className="competencies-section">
      <h4 className="comp-title">Core Competencies</h4>
      <div className="comp-grid">
        {skillsData.competencies.map((c) => (
          <span key={c} className="comp-tag">{c}</span>
        ))}
      </div>
    </div>
    <div className="tools-section">
      <h4 className="tools-title">Tools & Platforms</h4>
      <div className="tools-cloud">
        {skillsData.tools.map((t) => (
          <span key={t} className="tool-tag">{t}</span>
        ))}
      </div>
    </div>
  </section>
);

export default Skills;
