
import React, { useState, useEffect } from "react";

const defaultProjects = [
  {
    id: 1,
    name: "Lane Following Robot",
    category: "Robotics",
    status: "In Progress"
  },
  {
    id: 2,
    name: "Voice Controlled LED",
    category: "IoT",
    status: "Completed"
  },
  {
    id: 3,
    name: "Virtual Mouse",
    category: "Computer Vision",
    status: "In Progress"
  }
];

function App() {
  const [projects, setProjects] = useState(defaultProjects);

  useEffect(() => {
    const saved = localStorage.getItem("nitya_projects");

    if (saved) {
      try {
        setProjects(JSON.parse(saved));
      } catch {
        setProjects(defaultProjects);
      }
    }
  }, []);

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
        <h1>Hi, I'm <span>Nitya Desai.</span></h1>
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
          {projects.map(project => (
            <article className="project-card" key={project.id}>
              <h3>{project.name}</h3>
              <p>{project.category}</p>
              <p>{project.status}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section" id="skills">
        <p className="eyebrow">MY TOOLKIT</p>
        <h2>Skills & Technologies</h2>
        <div className="skills">
          {[
            "Python", "C++", "Arduino", "OpenCV",
            "React", "HTML", "CSS", "Robotics"
          ].map(skill => <span key={skill}>{skill}</span>)}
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
