
import React from "react";

function App() {
  return (
    <main>
      <nav className="navbar">
        <div className="logo">N<span>.</span></div>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <section className="hero" id="home">
        <p className="eyebrow">WELCOME TO MY DIGITAL SPACE</p>

        <h1>
          Hi, I'm <span>Nitya Desai.</span>
        </h1>

        <h2>Student • Developer • Robotics Enthusiast</h2>

        <p className="intro">
          Exploring technology, building intelligent systems,
          and turning innovative ideas into reality.
        </p>

        <a className="primary-btn" href="#projects">
          Explore My Work →
        </a>
      </section>

      <section className="section" id="about">
        <p className="eyebrow">GET TO KNOW ME</p>
        <h2>About Me</h2>
        <p>
          I am a student passionate about programming,
          robotics, artificial intelligence, and technology.
          I enjoy experimenting with ideas and developing
          practical projects.
        </p>
      </section>

      <section className="section" id="projects">
        <p className="eyebrow">WHAT I'M BUILDING</p>
        <h2>Featured Projects</h2>

        <div className="project-grid">
          <article className="project-card">
            <h3>Lane Following Robot</h3>
            <p>Autonomous navigation using computer vision and robotics.</p>
          </article>

          <article className="project-card">
            <h3>Voice Controlled LED</h3>
            <p>Voice recognition integrated with Arduino hardware.</p>
          </article>

          <article className="project-card">
            <h3>Virtual Mouse</h3>
            <p>Gesture-based computer interaction using OpenCV.</p>
          </article>
        </div>
      </section>

      <section className="section" id="skills">
        <p className="eyebrow">MY TOOLKIT</p>
        <h2>Skills & Technologies</h2>
        <div className="skills">
          {["Python", "C++", "Arduino", "OpenCV", "React", "HTML", "CSS", "Robotics"].map(skill => (
            <span key={skill}>{skill}</span>
          ))}
        </div>
      </section>

      <section className="section" id="contact">
        <p className="eyebrow">LET'S CONNECT</p>
        <h2>Contact</h2>
        <p>Interested in technology and collaboration?</p>
        <a className="primary-btn" href="mailto:your-email@example.com">
          Get in Touch →
        </a>
      </section>

      <footer>
        © {new Date().getFullYear()} Nitya Desai. All rights reserved.
      </footer>
    </main>
  );
}

export default App;
