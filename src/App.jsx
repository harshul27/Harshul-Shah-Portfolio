import React, { useState } from "react";
import "./App.css";

function App() {
  const [showModal, setShowModal] = useState(true);
  const [dontShowAgain, setDontShowAgain] = useState(false);

  const handleShowContent = () => {
    if (dontShowAgain) {
      localStorage.setItem("hideModal", "true");
    }
    setShowModal(false);
  };

  const handleExpand = () => {
    // Expand functionality can be added here
    console.log("Expand clicked");
  };

  return (
    <div className="app">
      {/* Main container */}
      <div className="main-container">
        {/* Content area */}
        <div className="content-area">
          {/* Background content layer */}
          <div className="background-layer">
            <div className="portfolio-content">
              <header className="portfolio-header">
                <h1>Harshul Shah</h1>
                <p>Frontend Developer & Creative Designer</p>
              </header>

              <main className="portfolio-main">
                <section className="hero-section">
                  <h2>Welcome to My Portfolio</h2>
                  <p>Creating beautiful and functional digital experiences</p>
                </section>

                <section className="skills-section">
                  <h3>Skills & Technologies</h3>
                  <div className="skills-grid">
                    <div className="skill-item">React</div>
                    <div className="skill-item">JavaScript</div>
                    <div className="skill-item">CSS</div>
                    <div className="skill-item">Node.js</div>
                  </div>
                </section>

                <section className="projects-section">
                  <h3>Featured Projects</h3>
                  <div className="project-grid">
                    <div className="project-card">
                      <h4>Project One</h4>
                      <p>Description of your amazing project</p>
                    </div>
                    <div className="project-card">
                      <h4>Project Two</h4>
                      <p>Description of another great project</p>
                    </div>
                  </div>
                </section>
              </main>
            </div>
          </div>

          {/* Expand control button */}
          <button className="expand-control" onClick={handleExpand}>
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M21 21L15 15M3 3L9 9M21 3L15 9M3 21L9 15"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>

        {/* Modal overlay */}
        {showModal && (
          <div className="modal-overlay">
            {/* Modal container */}
            <div className="modal-container">
              {/* Modal dialog */}
              <div className="modal-dialog">
                {/* Header image placeholder */}
                <div className="header-image">
                  <div className="logo-placeholder">
                    <svg
                      width="48"
                      height="48"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M12 2L2 7L12 12L22 7L12 2Z"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M2 17L12 22L22 17"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M2 12L12 17L22 12"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                </div>

                {/* Modal heading */}
                <h2 className="modal-heading">
                  You are viewing a user-generated
                </h2>

                {/* Description text */}
                <p className="description-text">
                  This is a preview of user-generated content that was created
                  using modern web technologies and best practices.
                </p>

                {/* Checkbox section */}
                <div className="checkbox-section">
                  <input
                    type="checkbox"
                    id="dontShow"
                    checked={dontShowAgain}
                    onChange={(e) => setDontShowAgain(e.target.checked)}
                    className="checkbox-input"
                  />
                  <label htmlFor="dontShow" className="checkbox-label">
                    Don't show this message again
                  </label>
                </div>

                {/* Primary action button */}
                <button className="primary-button" onClick={handleShowContent}>
                  Show Content
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
