
import React, { useState } from "react";

const initialProjects = [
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

function getSavedProjects() {
  try {
    const saved = localStorage.getItem("nitya_projects");
    return saved ? JSON.parse(saved) : initialProjects;
  } catch {
    return initialProjects;
  }
}

function App() {
  const [active, setActive] = useState("Overview");
  const [projects, setProjects] = useState(getSavedProjects);
  const [newProject, setNewProject] = useState("");
  const [newCategory, setNewCategory] = useState("");

  function saveProjects(updated) {
    setProjects(updated);
    localStorage.setItem("nitya_projects", JSON.stringify(updated));
  }

  function addProject() {
    if (!newProject.trim()) return;

    const project = {
      id: Date.now(),
      name: newProject.trim(),
      category: newCategory.trim() || "General",
      status: "In Progress"
    };

    saveProjects([...projects, project]);
    setNewProject("");
    setNewCategory("");
  }

  function editProject(project) {
    const name = prompt("Enter project name:", project.name);
    if (name === null || !name.trim()) return;

    const category = prompt(
      "Enter project category:",
      project.category
    );

    if (category === null || !category.trim()) return;

    const updated = projects.map(p =>
      p.id === project.id
        ? {
            ...p,
            name: name.trim(),
            category: category.trim()
          }
        : p
    );

    saveProjects(updated);
  }

  function deleteProject(id) {
    if (!window.confirm("Delete this project?")) return;

    saveProjects(projects.filter(project => project.id !== id));
  }

  const menu = ["Overview", "Projects", "Messages", "Settings"];

  return (
    <div className="dashboard">

      <aside className="sidebar">
        <h2 className="brand">N<span>.</span> ADMIN</h2>

        <p className="side-label">WORKSPACE</p>

        {menu.map(item => (
          <button
            key={item}
            className={
              active === item
                ? "menu-item active"
                : "menu-item"
            }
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
              <span>
                Manage your portfolio from one place.
              </span>
            </section>

            <section className="stats">

              <article className="stat-card">
                <span>Total Projects</span>
                <h2>{projects.length}</h2>
              </article>

              <article className="stat-card">
                <span>Completed</span>
                <h2>
                  {projects.filter(
                    p => p.status === "Completed"
                  ).length}
                </h2>
              </article>

              <article className="stat-card">
                <span>In Progress</span>
                <h2>
                  {projects.filter(
                    p => p.status === "In Progress"
                  ).length}
                </h2>
              </article>

            </section>

            <section className="panel">
              <h3>Recent Projects</h3>

              {projects.slice(0, 5).map(project => (
                <div className="project-row" key={project.id}>
                  <div>
                    <strong>{project.name}</strong>
                    <p>{project.category}</p>
                  </div>

                  <span className="status">
                    {project.status}
                  </span>
                </div>
              ))}
            </section>
          </>
        )}

        {active === "Projects" && (
          <section className="panel">

            <h3>Project Management</h3>

            <p className="muted">
              Add, edit and manage portfolio projects.
            </p>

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

              <button onClick={addProject}>
                + Add Project
              </button>

            </div>

            {projects.map(project => (
              <div className="project-row" key={project.id}>

                <div>
                  <strong>{project.name}</strong>
                  <p>{project.category}</p>
                </div>

                <div className="project-actions">

                  <button
                    onClick={() => editProject(project)}
                  >
                    Edit
                  </button>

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

        {active === "Messages" && (
          <section className="panel">
            <h3>Messages</h3>
            <p className="muted">
              Contact messages will appear here after
              we connect the portfolio contact form.
            </p>
          </section>
        )}

        {active === "Settings" && (
          <section className="panel">
            <h3>Dashboard Settings</h3>
            <p className="muted">
              Nitya Desai Portfolio Administration
            </p>
            <p>Version 1.0.0</p>
            <p>Storage: Browser Local Storage</p>
          </section>
        )}

      </main>
    </div>
  );
}

export default App;
