export default function Projects() {
  return (
    <>
      <div className="topbar">
        <input className="search" placeholder="Search projects..." />
      </div>

      <h1>Projects</h1>

      <div className="project-grid">
        <div className="project-card">Project 1</div>
        <div className="project-card">Project 2</div>
        <div className="project-card">Project 3</div>
      </div>
    </>
  );
}