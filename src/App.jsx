import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [showModal, setShowModal] = useState(true);
  const [dontShowAgain, setDontShowAgain] = useState(false);

  // Force modal to show for demo purposes
  // useEffect(() => {
  //   const hideModal = localStorage.getItem("hideModal");
  //   if (hideModal === "true") {
  //     setShowModal(false);
  //   }
  // }, []);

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
                d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"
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
          <div className="modal-overlay">
            {/* Centered modal content container */}
            <div className="modal-container">
              {/* Modal dialog box - max 500px width, light gray background with border, 24px padding, centered text */}
              <div className="modal-dialog">
                {/* Header image - responsive width */}
                <div className="header-image">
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

                {/* Main heading - 24px bold white text */}
                <h1 className="modal-heading">
                  You are viewing a user-generated
                </h1>

                {/* Description text - 14px light gray text, left aligned */}
                <p className="description-text">
                  This is a preview of user-generated content that was created
                  using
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
