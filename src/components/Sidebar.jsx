import { NavLink } from 'react-router-dom'

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="logo">
        <span className="logo-icon">✓</span>
        <span>TaskFlow</span>
      </div>
      <nav className="nav">
        <NavLink to="/" end className="nav-link">
          🏠 Dashboard
        </NavLink>
        <NavLink to="/add-task" className="nav-link">
          ➕ Add Task
        </NavLink>
        <NavLink to="/tasks" className="nav-link">
          📋 My Tasks
        </NavLink>
        <NavLink to="/about" className="nav-link">
          ℹ️ About
        </NavLink>
        <NavLink to="/contact" className="nav-link">
          ✉️ Contact
        </NavLink>
      </nav>
      <div className="sidebar-footer">
        <p>Tooba Shahid</p>
        <span>● Online</span>
      </div>
    </aside>
  )
}

export default Sidebar