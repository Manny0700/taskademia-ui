export default function Dashboard() {
  return (
    <>
      <div className="topbar">
        <input
          className="search"
          placeholder="Search projects or people..."
        />
      </div>

      <h1>Dashboard</h1>

      <div className="stats-grid">
        <div className="stat-card">
          <h2>Active Projects</h2>
          <h1>6</h1>
          <p>6 total projects</p>
        </div>

        <div className="stat-card">
          <h2>Tasks Progress</h2>
          <h1>7/33</h1>
          <p>21% completed</p>
        </div>

        <div className="stat-card">
          <h2>Team Members</h2>
          <h1>6</h1>
          <p>Across all projects</p>
        </div>
      </div>
    </>
  );
}