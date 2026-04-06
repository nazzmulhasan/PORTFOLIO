import React, { useState } from "react";
import { projectsData } from "../data/data";
import "../styles/Sections.css";

const Projects = () => {
  const [hovered, setHovered] = useState(null);
  return (
    <section className="section" id="projects">
      <div className="section-header">
        <span className="section-pill">💼 Projects</span>
        <h2 className="section-title">Featured Work</h2>
        <p className="section-subtitle">A curated selection of projects across WordPress, ReactJS, and full-stack development.</p>
      </div>
      <div className="projects-grid">
        {projectsData.map((project, i) => (
          <div
            className="project-card"
            key={project.id}
            onMouseEnter={() => setHovered(project.id)}
            onMouseLeave={() => setHovered(null)}
            style={{ "--accent-color": project.color, animationDelay: `${i * 0.07}s` }}
          >
            <div className="project-card-bg" style={{ background: `radial-gradient(circle at 80% 20%, ${project.color}18 0%, transparent 60%)` }}></div>
            <div className="project-top">
              <div className="project-category-badge">{project.category}</div>
              <div className="project-year">{project.year}</div>
            </div>
            <div className="project-color-bar" style={{ background: project.color, boxShadow: `0 0 8px ${project.color}` }}></div>
            <h3 className="project-title">{project.title}</h3>
            <p className="project-description">{project.description}</p>
            <div className="project-tech-list">
              {project.tech.map((t) => (<span key={t} className="project-tech-tag">{t}</span>))}
            </div>
            <a href={project.link} className="project-cta" target="_blank">
              View Project
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </a>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
