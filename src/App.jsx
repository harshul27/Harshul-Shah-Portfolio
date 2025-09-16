import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [showModal, setShowModal] = useState(true);
  const [dontShowAgain, setDontShowAgain] = useState(false);

  useEffect(() => {
    // Clear any existing localStorage to ensure modal shows
    localStorage.removeItem("hideModal");
    setShowModal(true);
  }, []);

  const handleShowContent = () => {
    if (dontShowAgain) {
      localStorage.setItem("hideModal", "true");
    }
    setShowModal(false);
  };

  const handleExpand = () => {
    // Expand functionality
    console.log("Expand clicked");
  };

  return (
    <div className="app">
      {/* Main container with full width and 800px height */}
      <div className="main-container">
        {/* Content area with relative positioning, 760px height, pointer events disabled */}
        <div className="content-area">
          {/* Background content layer - full size, no pointer events */}
          <div className="background-layer"></div>

          {/* Maximize/expand control button - positioned bottom-right with gray background, white icon, 6px border radius */}
          <button className="expand-control" onClick={handleExpand}>
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>

        {/* Modal overlay - full screen with dark semi-transparent background, backdrop blur effect */}
        {showModal && (
          <div className="modal-overlay" style={{background: 'rgba(255, 0, 0, 0.5)'}}>
            {/* DEBUG: Red background to ensure modal is visible */}
            <div className="modal-container">
              {/* Modal dialog box - max 500px width, light gray background with border, 24px padding, centered text */}
              <div className="modal-dialog" style={{background: 'white', border: '3px solid red'}}>
                {/* Builder.io logo image at the top */}
                <div className="logo-image">
                  <img src="https://cdn.builder.io/api/v1/image/assets%2FYJIGb4i01jvw0SRdL5Bt%2F873aa9bf5d8d4960abbee6d913862e1c" alt="Builder.io Logo" width="134" height="auto" />
                </div>

                {/* Main heading with purple Builder.io badge inline */}
                <h1 className="modal-heading">
                  You are viewing a user-generated <span className="builder-badge">Builder.io</span>
                </h1>

                {/* Description paragraph with underlined Builder.io link */}
                <p className="description-text">
                  This is a preview of user-generated content that was created using <a href="https://builder.io" className="builder-link" target="_blank" rel="noopener noreferrer">Builder.io</a>
                </p>

                {/* Checkbox section - centered flex layout with 16px bottom margin */}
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

                {/* Primary action button - blue background, dark text, 6px border radius, 24px horizontal padding */}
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
