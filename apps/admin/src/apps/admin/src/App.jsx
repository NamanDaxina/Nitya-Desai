
import React, { useState } from "react";

const defaultProjects = [
  { id: 1, name: "Lane Following Robot", category: "Robotics", status: "In Progress" },
  { id: 2, name: "Voice Controlled LED", category: "IoT", status: "Completed" },
  { id: 3, name: "Virtual Mouse", category: "Computer Vision", status: "In Progress" }
];

const defaultAbout =
  "I am a student passionate about programming, robotics, artificial intelligence, and technology.";

const defaultSkills = [
  "Python", "C++", "Arduino", "OpenCV",
  "React", "HTML", "CSS", "Robotics"
];

function readStorage(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch {
    return fallback;
  }
}

function App() {
  const [active, setActive] = useState("Overview");

  const [projects, setProjects] = useState(() =>
    readStorage("nitya_projects", defaultProjects)
  );

  const [about, setAbout] = useState(() =>
    readStorage("nitya_about", defaultAbout)
  );

  const [skills, setSkills] = useState(() =>
    readStorage("nitya_skills", defaultSkills)
  );

  const [newProject, setNewProject] = useState("");
  const [newCategory, setNewCategory] = useState("");
  const [newSkill, setNewSkill] = useState("");

  function save(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  }

  function saveProjects(updated) {
    setProjects(updated);
    save("nitya_projects", updated);
  }

  function addProject() {
    if (!newProject.trim()) return;

    saveProjects([
      ...projects,
      {
        id: Date.now(),
        name: newProject.trim(),
        category: newCategory.trim() || "General",
        status: "In Progress"
      }
    ]);

    setNewProject("");
    setNewCategory("");
  }

  function editProject(project) {
    const name = prompt("Project name:", project.name);
    if (name === null || !name.trim()) return;

    const category = prompt("Project category:", project.category);
    if (category === null || !category.trim()) return;

    saveProjects(projects.map(p =>
      p.id === project.id
        ? { ...p, name: name.trim(), category: category.trim() }
        : p
    ));
  }

  function deleteProject(id) {
    if (!confirm("Delete this project?")) return;
    saveProjects(projects.filter(p => p.id !== id));
  }

  function saveAbout() {
    save("nitya_about", about);
    alert("About section saved in this browser.");
  }

  function addSkill() {
    if (!newSkill.trim()) return;

    const updated = [...skills, newSkill.trim()];
    setSkills(updated);
    save("nitya_skills", updated);
    setNewSkill("");
  }

  function deleteSkill(skill) {
    const updated = skills.filter(s => s !== skill);
    setSkills(updated);
    save("nitya_skills", updated);
  }

  const menu = [
    "Overview",
    "Projects",
    "About",
    "Skills",
    "Messages",
    "Settings"
  ];

  return (
    <div className="dashboard">

      <aside className="sidebar">
        <h2 className="brand">N<span>.</span> ADMIN</h2>
        <p className="side-label">WORKSPACE</p>

        {menu.map(item => (
          <button
            key={item}
            className={active === item ? "menu-item active" : "menu-item"}
            onClick={() => setActive(item)}
          >
            {item}
          </button>
        ))}

        <div className="sidebar-bottom">
          <span>PORTFOLIO CONTROL</span>
          <p>Nitya Desai</p>
          <small>Administrator</small>
        </div>
      </aside>

      <main className="main">

        <header className="topbar">
          <div>
            <p className="breadcrumb">
              WORKSPACE / {active.toUpperCase()}
            </p>
            <h1>{active}</h1>
          </div>
          <div className="profile">ND</div>
        </header>

        {active === "Overview" && (
          <>
            <section className="welcome">
              <p>CONTROL CENTER</p>
              <h2>Welcome to your dashboard.</h2>
              <span>Manage your portfolio from one place.</span>
            </section>

            <section className="stats">
              <article className="stat-card">
                <span>Total Projects</span>
                <h2>{projects.length}</h2>
              </article>

              <article className="stat-card">
                <span>Completed</span>
                <h2>{projects.filter(p => p.status === "Completed").length}</h2>
              </article>

              <article className="stat-card">
                <span>Total Skills</span>
                <h2>{skills.length}</h2>
              </article>
            </section>
          </>
        )}

        {active === "Projects" && (
          <section className="panel">
            <h3>Project Management</h3>

            <div className="add-project">
              <input
                value={newProject}
                onChange={e => setNewProject(e.target.value)}
                placeholder="Project name"
              />

              <input
                value={newCategory}
                onChange={e => setNewCategory(e.target.value)}
                placeholder="Category"
              />

              <button onClick={addProject}>+ Add Project</button>
            </div>

            {projects.map(project => (
              <div className="project-row" key={project.id}>
                <div>
                  <strong>{project.name}</strong>
                  <p>{project.category} · {project.status}</p>
                </div>

                <div className="project-actions">
                  <button onClick={() => editProject(project)}>Edit</button>
                  <button
                    className="delete-btn"
                    onClick={() => deleteProject(project.id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </section>
        )}

        {active === "About" && (
          <section className="panel">
            <h3>Edit About Me</h3>
            <p className="muted">
              Update the introduction displayed on your portfolio.
            </p>

            <textarea
              value={about}
              onChange={e => setAbout(e.target.value)}
              rows="7"
              style={{
                width: "100%",
                background: "#080f1d",
                color: "white",
                border: "1px solid #2b405e",
                borderRadius: "8px",
                padding: "15px",
                resize: "vertical"
              }}
            />

            <button
              className="save-btn"
              onClick={saveAbout}
              style={{
                marginTop: "15px",
                padding: "12px 22px",
                background: "#2878e8",
                color: "white",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer"
              }}
            >
              Save About Section
            </button>
          </section>
        )}

        {active === "Skills" && (
          <section className="panel">
            <h3>Skills Management</h3>

            <div className="add-project">
              <input
                value={newSkill}
                onChange={e => setNewSkill(e.target.value)}
                placeholder="Enter a skill"
              />
              <button onClick={addSkill}>+ Add Skill</button>
            </div>

            <div className="skills">
              {skills.map(skill => (
                <span key={skill}>
                  {skill}
                  <button
                    onClick={() => deleteSkill(skill)}
                    style={{
                      marginLeft: "10px",
                      background: "transparent",
                      color: "#ff8c9c",
                      border: "none",
                      cursor: "pointer"
                    }}
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          </section>
        )}

        {active === "Messages" && (
          <section className="panel">
            <h3>Messages</h3>
            <p className="muted">
              Contact message management will be connected in a later step.
            </p>
          </section>
        )}

        {active === "Settings" && (
          <section className="panel">
            <h3>Settings</h3>
            <p>Nitya Desai Portfolio Administration</p>
            <p>Version 1.0.0</p>
            <p>Storage: Browser Local Storage</p>
          </section>
        )}

      </main>
    </div>
  );
}

export default App;
