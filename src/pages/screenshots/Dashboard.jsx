import { useState } from 'react'
import { Link } from 'react-router-dom'

function Dashboard({ tasks }) {
  const [search, setSearch] = useState('')

  const total = tasks.length
  const completed = tasks.filter((t) => t.status === 'Completed').length
  const pending = tasks.filter((t) => t.status === 'Pending').length

  const filtered = tasks.filter((t) =>
    t.title.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="page">
      <div className="topbar">
        <input
          className="search"
          placeholder="Search tasks..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <span className="bell">🔔</span>
      </div>

      <div className="hero">
        <div>
          <h1>Stay Productive!</h1>
          <p>Organize your tasks and get more done.</p>
          <Link to="/add-task" className="btn">Add New Task →</Link>
        </div>
        <div className="hero-icon">📋</div>
      </div>

      <div className="stats">
        <div className="stat blue">
          <span>📌</span>
          <h2>{total}</h2>
          <p>Total Tasks</p>
        </div>
        <div className="stat green">
          <span>✅</span>
          <h2>{completed}</h2>
          <p>Completed</p>
        </div>
        <div className="stat orange">
          <span>⏳</span>
          <h2>{pending}</h2>
          <p>Pending</p>
        </div>
      </div>

      <h2 className="section-title">Your Tasks</h2>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Task Title</th>
              <th>Status</th>
              <th>Priority</th>
            </tr>
          </thead>
          <tbody>
            {filtered.slice(0, 5).map((t, i) => (
              <tr key={t.id}>
                <td>{i + 1}</td>
                <td>{t.title}</td>
                <td>
                  <span className={`badge ${t.status === 'Completed' ? 'green' : 'orange'}`}>
                    {t.status}
                  </span>
                </td>
                <td>
                  <span className={`badge priority-${t.priority.toLowerCase()}`}>
                    {t.priority}
                  </span>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan="4" className="empty">No tasks found</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Dashboard