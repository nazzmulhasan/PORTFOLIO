import React, { useState } from "react";
import { profileData } from "../data/data";
import profileImg from "../images/profileImg.png"
import "../styles/Sidebar.css";

const navItems = [
  { id: "education", icon: "🎓", label: "Education" },
  { id: "projects", icon: "💼", label: "Projects" },
  { id: "experience", icon: "⚡", label: "Experience" },
  { id: "skills", icon: "🛠", label: "Skills" },
];

const Sidebar = ({ activeSection, onNavClick, onDownloadCV }) => {
  const [imgError, setImgError] = useState(false);

  const initials = profileData.name
    .split(" ")
    .map((n) => n[0])
    .join("");

  return (
    <aside className="sidebar">
      <div className="sidebar-inner">
        {/* Header */}
        <div className="sidebar-header">
          <span className="sidebar-brand">{profileData.name}</span>
          <span className="sidebar-title-badge">{profileData.title}</span>
        </div>

        {/* Avatar */}
        <div className="avatar-wrapper">
          <div className="avatar-ring">
            <div className="avatar-circle">
              {!imgError ? (
                <img
                  // src="https://randomuser.me/api/portraits/men/32.jpg"
                  src={profileImg}
                  alt={profileData.name}
                  className="avatar-img"
                  onError={() => setImgError(true)}
                />
              ) : (
                <span className="avatar-initials">{initials}</span>
              )}
            </div>
          </div>
          <div className="avatar-status">
            <span className="status-dot"></span>
            Available for work
          </div>
        </div>

        {/* Meta */}
        <div className="sidebar-meta">
          <div className="meta-item">
            <span className="meta-label">Specialization</span>
            <span className="meta-value">{profileData.specialization}</span>
          </div>
          <div className="meta-item">
            <span className="meta-label">Location</span>
            <span className="meta-value">{profileData.location}</span>
          </div>
          <div className="meta-item">
            <span className="meta-label">Email</span>
            <span className="meta-value">{profileData.email}</span>
          </div>
          <div className="meta-item">
            <span className="meta-label">Phone</span>
            <span className="meta-value">{profileData.phone}</span>
          </div>
        </div>

        {/* Bio */}
        <p className="sidebar-bio">{profileData.bio}</p>

        {/* Stats */}
        <div className="sidebar-stats">
          {profileData.stats.map((stat, i) => (
            <div className="stat-box" key={i}>
              <span className="stat-value">{stat.value}</span>
              <span className="stat-label">{stat.label}</span>
            </div>
          ))}
        </div>

        {/* Socials */}
        <div className="sidebar-socials">
          {Object.entries(profileData.socials).map(([key, href]) => (
            <a key={key} href={href} className="social-link" target="_blank" rel="noreferrer" aria-label={key}>
              <SocialIcon name={key} />
            </a>
          ))}
        </div>

        {/* CTA */}
        <div className="sidebar-cta-group">
          <a href={`mailto:${profileData.email}`} className="sidebar-cta">
            <span>Let's Work Together</span>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
          </a>
          {/* <button className="sidebar-cta-cv" onClick={onDownloadCV}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/></svg>
            Download CV
          </button> */}
        </div>

        {/* Nav Dots */}
        <nav className="sidebar-nav">
          {navItems.map((item) => (
            <button
              key={item.id}
              className={`nav-dot ${activeSection === item.id ? "active" : ""}`}
              onClick={() => onNavClick(item.id)}
              title={item.label}
            >
              <span className="nav-dot-icon">{item.icon}</span>
              <span className="nav-dot-label">{item.label}</span>
            </button>
          ))}
        </nav>
      </div>
    </aside>
  );
};

const SocialIcon = ({ name }) => {
  const icons = {
    github: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58v-2.23c-3.34.73-4.04-1.61-4.04-1.61-.54-1.38-1.33-1.74-1.33-1.74-1.09-.74.08-.73.08-.73 1.2.08 1.84 1.23 1.84 1.23 1.07 1.83 2.81 1.3 3.5 1 .1-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 3-.4c1.02 0 2.04.13 3 .4 2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.25 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.63-5.49 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.21.7.82.58C20.56 21.8 24 17.3 24 12c0-6.63-5.37-12-12-12z" />
      </svg>
    ),
    linkedin: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
        <path d="M20.45 20.45h-3.56V15c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.95v5.54H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14zm1.78 13.02H3.56V9h3.56v11.45zM22.23 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.22.79 24 1.77 24h20.46c.98 0 1.77-.78 1.77-1.73V1.73C24 .77 23.21 0 22.23 0z" />
      </svg>
    ),
    facebook: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
),

    twitter: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
    dribbble: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
        <path d="M12 0C5.37 0 0 5.37 0 12s5.37 12 12 12 12-5.37 12-12S18.63 0 12 0zm7.97 5.53a10.17 10.17 0 0 1 2.28 6.35c-.33-.07-3.65-.74-7-.32-.07-.18-.14-.37-.22-.55-.2-.52-.44-1.04-.67-1.54 3.72-1.52 5.42-3.7 5.61-3.94zM12 1.8a10.17 10.17 0 0 1 6.83 2.62c-.16.22-1.7 2.27-5.28 3.6A46.07 46.07 0 0 0 9.66 2.1 10.23 10.23 0 0 1 12 1.8zm-2.22.43a41.98 41.98 0 0 1 3.83 5.87c-4.82 1.28-9.08 1.26-9.54 1.25A10.21 10.21 0 0 1 9.78 2.23zM1.8 12.01v-.26c.44.01 5.43.07 10.6-1.47.3.58.58 1.17.83 1.77l-.38.1c-5.35 1.73-8.19 6.47-8.43 6.87A10.16 10.16 0 0 1 1.8 12.01zm10.2 10.2a10.17 10.17 0 0 1-6.22-2.11c.2-.39 2.5-4.84 8.35-6.9l.07-.03a36.53 36.53 0 0 1 1.86 6.6 10.18 10.18 0 0 1-4.06.44zm5.85-1.36a38.17 38.17 0 0 0-1.73-6.15c3.12-.5 5.86.32 6.2.42a10.22 10.22 0 0 1-4.47 5.73z" />
      </svg>
    ),
  };
  return icons[name] || null;
};

export default Sidebar;
