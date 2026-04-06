import React, { useState, useEffect } from "react";
import Sidebar from "./components/Sidebar";
import Education from "./components/Education";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import { profileData } from "./data/data";
import profileImg from "./images/profileImg.png"
import "./styles/App.css";

const navItems = [
  { id: "intro",      label: "Introduction", icon: "✦" },
  { id: "education",  label: "Education",    icon: "🎓" },
  { id: "projects",   label: "Projects",     icon: "💼" },
  { id: "experience", label: "Experience",   icon: "⚡" },
  { id: "skills",     label: "Skills",       icon: "🛠" },
];

/* ─── CV Download Popup ─── */
const CVPopup = ({ onClose }) => {
  const handleYes = () => {
    const link = document.createElement("a");
    link.href = "/Nazmul_Hasan_CV.pdf";
    link.download = "Nazmul_Hasan_CV.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    onClose();
  };
  return (
    <div className="popup-overlay" onClick={onClose}>
      <div className="popup-box" onClick={e => e.stopPropagation()}>
        <div className="popup-icon">
          <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
            <polyline points="7 10 12 15 17 10"/>
            <line x1="12" y1="15" x2="12" y2="3"/>
          </svg>
        </div>
        <h3 className="popup-title">Download CV?</h3>
        <p className="popup-desc">Do you want to download Nazmul Hasan's CV as a PDF?</p>
        <div className="popup-actions">
          <button className="popup-btn popup-btn--no" onClick={onClose}>No, Cancel</button>
          <button className="popup-btn popup-btn--yes" onClick={handleYes}>
            Yes, Download
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

/* ─── Hamburger Mobile Menu ─── */
const HamburgerMenu = ({ activePage, setActivePage, open, onClose }) => (
  <>
    {open && <div className="ham-overlay" onClick={onClose} />}
    <div className={`ham-drawer ${open ? "ham-drawer--open" : ""}`}>
      <div className="ham-header">
        <div className="ham-profile">
          {/* <div className="ham-avatar"> */}

            <div className="avatar-wrapper">
              <div className="avatar-ring">
            <div className="avatar-circle">
              
                <img
                  src={profileImg}
                  alt={profileData.name}
                  className="avatar-img"
                  onError={() => setImgError(true)}
                />
             
            </div>
              </div>
              <div className="avatar-status">
                <span className="status-dot"></span>
                  Available for work
              </div>
            </div>

          {/* </div> */}
          <div>
            <div className="ham-name">{profileData.name}</div>
            <div className="ham-role">{profileData.title}</div>
          </div>
        </div>
        <button className="ham-close" onClick={onClose}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M18 6L6 18M6 6l12 12"/>
          </svg>
        </button>
      </div>
      <nav className="ham-nav">
        {navItems.map(item => (
          <button
            key={item.id}
            className={`ham-nav-item ${activePage === item.id ? "ham-nav-item--active" : ""}`}
            onClick={() => { setActivePage(item.id); onClose(); }}
          >
            <span className="ham-nav-icon">{item.icon}</span>
            <span className="ham-nav-label">{item.label}</span>
            <svg className="ham-nav-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </button>
        ))}
      </nav>
      <div className="ham-footer">
        <div className="ham-contact-row">
          <span className="ham-contact-icon">✉️</span>
          <span>{profileData.email}</span>
        </div>
        <div className="ham-contact-row">
          <span className="ham-contact-icon">📱</span>
          <span>{profileData.phone}</span>
        </div>
        <div className="ham-contact-row">
          <span className="ham-contact-icon">📍</span>
          <span>{profileData.location}</span>
        </div>
      </div>
    </div>
  </>
);

/* ─── Mobile Top Bar ─── */
const MobileTopBar = ({ activePage, onHamburger, onDownloadCV }) => {
  const current = navItems.find(n => n.id === activePage);
  return (
    <div className="mobile-topbar">
      <div className="mobile-topbar-left">
        <button className="hamburger-btn" onClick={onHamburger} aria-label="Menu">
          <span /><span /><span />
        </button>
        <div className="mobile-topbar-info">
          <span className="mobile-topbar-name">{profileData.name}</span>
          <span className="mobile-topbar-page">{current?.icon} {current?.label}</span>
        </div>
      </div>
      <button className="mobile-cv-btn" onClick={onDownloadCV}>
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>
        </svg>
        CV
      </button>
    </div>
  );
};

/* ─── Introduction Page ─── */
const IntroPage = ({ onDownloadCV }) => (
  <div className="intro-page">
    <div className="intro-eyebrow">✦ Introduction</div>
    <h1 className="intro-title">
      Hi, I'm <span className="intro-highlight">{profileData.name}</span>
    </h1>
    <h2 className="intro-role">{profileData.tagline}</h2>
    <p className="intro-bio">{profileData.bio}</p>

    <div className="intro-info-grid">
      <div className="info-card">
        <span className="info-icon">📍</span>
        <div><span className="info-label">Location</span><span className="info-value">{profileData.location}</span></div>
      </div>
      <div className="info-card">
        <span className="info-icon">✉️</span>
        <div><span className="info-label">Email</span><span className="info-value">{profileData.email}</span></div>
      </div>
      <div className="info-card">
        <span className="info-icon">📱</span>
        <div><span className="info-label">Phone</span><span className="info-value">{profileData.phone}</span></div>
      </div>
      <div className="info-card">
        <span className="info-icon">⚙️</span>
        <div><span className="info-label">Specialization</span><span className="info-value">{profileData.specialization}</span></div>
      </div>
    </div>

    <div className="intro-stats">
      {profileData.stats.map((s, i) => (
        <div className="intro-stat" key={i}>
          <span className="intro-stat-val">{s.value}</span>
          <span className="intro-stat-label">{s.label}</span>
        </div>
      ))}
    </div>

    <div className="intro-actions">
      <a href={`mailto:${profileData.email}`} className="btn-primary">
        Hire Me
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
      </a>
      <button className="btn-secondary" onClick={onDownloadCV}>
        Download CV
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/></svg>
      </button>
    </div>

    <div className="intro-stack-label">Core Tech Stack</div>
    <div className="intro-stack">
      {["WordPress","Elementor","ReactJS","PHP","MySQL","HTML5","CSS3","JavaScript","Bootstrap","Tailwind CSS"].map(t => (
        <span key={t} className="stack-tag">{t}</span>
      ))}
    </div>
  </div>
);

/* ─── Main App ─── */
function App() {
  const [activePage, setActivePage]   = useState("intro");
  const [hamOpen,    setHamOpen]      = useState(false);
  const [showCVPopup, setShowCVPopup] = useState(false);
  const [isMobile,   setIsMobile]     = useState(window.innerWidth <= 900);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 900);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  /* lock body scroll when ham drawer open */
  useEffect(() => {
    document.body.style.overflow = hamOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [hamOpen]);

  const curIdx = navItems.findIndex(n => n.id === activePage);

  const renderPage = () => {
    switch (activePage) {
      case "intro":      return <IntroPage onDownloadCV={() => setShowCVPopup(true)} />;
      case "education":  return <Education />;
      case "projects":   return <Projects />;
      case "experience": return <Experience />;
      case "skills":     return <Skills />;
      default:           return <IntroPage onDownloadCV={() => setShowCVPopup(true)} />;
    }
  };

  return (
    <div className="portfolio-layout">

      {/* ── Sidebar — desktop only ── */}
      {!isMobile && (
        <Sidebar
          activeSection={activePage}
          onNavClick={setActivePage}
          onDownloadCV={() => setShowCVPopup(true)}
        />
      )}

      <div className="main-wrapper">

        {/* ── Mobile top bar ── */}
        {isMobile && (
          <MobileTopBar
            activePage={activePage}
            onHamburger={() => setHamOpen(true)}
            onDownloadCV={() => setShowCVPopup(true)}
          />
        )}

        {/* ── Desktop tab row ── */}
        {!isMobile && (
          <nav className="page-tabs">
            {navItems.map(item => (
              <button
                key={item.id}
                className={`page-tab ${activePage === item.id ? "page-tab--active" : ""}`}
                onClick={() => setActivePage(item.id)}
              >
                <span className="tab-icon">{item.icon}</span>
                <span className="tab-label">{item.label}</span>
              </button>
            ))}
          </nav>
        )}

        {/* ── Page content ── */}
        <main className="main-content" key={activePage}>
          {renderPage()}
        </main>

        {/* ── Bottom prev / next ── */}
        <div className="page-nav-bar">
          <button
            className={`page-nav-btn ${curIdx === 0 ? "page-nav-btn--hidden" : ""}`}
            onClick={() => setActivePage(navItems[curIdx - 1].id)}
            disabled={curIdx === 0}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
            {curIdx > 0 && navItems[curIdx - 1].label}
          </button>

          <div className="page-dots">
            {navItems.map(item => (
              <button
                key={item.id}
                className={`page-dot ${activePage === item.id ? "page-dot--active" : ""}`}
                onClick={() => setActivePage(item.id)}
                title={item.label}
              />
            ))}
          </div>

          <button
            className={`page-nav-btn page-nav-btn--next ${curIdx === navItems.length - 1 ? "page-nav-btn--hidden" : ""}`}
            onClick={() => setActivePage(navItems[curIdx + 1].id)}
            disabled={curIdx === navItems.length - 1}
          >
            {curIdx < navItems.length - 1 && navItems[curIdx + 1].label}
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </button>
        </div>
      </div>

      {/* ── Hamburger Drawer ── */}
      {isMobile && (
        <HamburgerMenu
          activePage={activePage}
          setActivePage={setActivePage}
          open={hamOpen}
          onClose={() => setHamOpen(false)}
        />
      )}

      {/* ── CV Download Popup ── */}
      {showCVPopup && <CVPopup onClose={() => setShowCVPopup(false)} />}
    </div>
  );
}

export default App;
