import "./index.css";
import {
  Home,
  CheckSquare,
  Folder,
  Users,
  Settings,
} from "lucide-react";

import { Routes, Route, useNavigate, useLocation } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import Projects from "./pages/Projects";
import Tasks from "./pages/Tasks";

export default function App() {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <div className="app">
      {/* Sidebar */}
      <aside className="sidebar">
        <div>
          <h2 className="logo">Taskademia</h2>

          <nav className="nav">
            <p
              className={location.pathname === "/" ? "active" : ""}
              onClick={() => navigate("/")}
            >
              <Home size={16} /> Dashboard
            </p>

            <p
              className={location.pathname === "/tasks" ? "active" : ""}
              onClick={() => navigate("/tasks")}
            >
              <CheckSquare size={16} /> Tasks
            </p>

            <p
              className={location.pathname === "/projects" ? "active" : ""}
              onClick={() => navigate("/projects")}
            >
              <Folder size={16} /> Projects
            </p>

            <p>
              <Users size={16} /> Team
            </p>

            <p>
              <Settings size={16} /> Settings
            </p>
          </nav>
        </div>

        <div className="workspace-card">
          <div className="workspace-icon">
            <Users size={20} />
          </div>
          <div>
            <p className="workspace-title">Team Workspace</p>
            <span className="workspace-members">6 members</span>
          </div>
        </div>
      </aside>

      {/* Pages */}
      <main className="main">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/tasks" element={<Tasks />} />
        </Routes>
      </main>
    </div>
  );
}