import React from "react";
import "./App.css";

function App() {
  return (
    <div className="app">
      <header className="header">
        <h1>Harshul Shah</h1>
        <p>Frontend Developer & Portfolio</p>
      </header>

      <main className="main-content">
        <section className="hero">
          <h2>Welcome to My Portfolio</h2>
          <p>This is a starting point for your portfolio website.</p>
        </section>

        <section className="about">
          <h3>About Me</h3>
          <p>Add your bio and information here.</p>
        </section>

        <section className="projects">
          <h3>Projects</h3>
          <p>Showcase your projects here.</p>
        </section>

        <section className="contact">
          <h3>Contact</h3>
          <p>Add your contact information here.</p>
        </section>
      </main>

      <footer className="footer">
        <p>&copy; 2024 Harshul Shah. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
