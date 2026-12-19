import { useState } from 'react'

function MyTasks({ tasks, onDelete, onUpdate, onToggle }) {
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('All')
  const [editing, setEditing] = useState(null)

  const filtered = tasks.filter((t) => {
    const matchSearch = t.title.toLowerCase().includes(search.toLowerCase())
    const matchFilter = filter === 'All' || t.status === filter
    return matchSearch && matchFilter
  })

  const startEdit = (task) => {
    setEditing({ ...task })
  }

  const saveEdit = () => {
    onUpdate(editing)
    setEditing(null)
  }

  return (
    <div className="page">
      <div className="page-head">
        <h1>My Tasks</h1>
        <a href="/add-task" className="btn">+ Add Task</a>
      </div>

      <div className="filters">
        <input
          className="search"
          placeholder="Search tasks..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option>All</option>
          <option>Pending</option>
          <option>Completed</option>
        </select>
      </div>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Title</th>
              <th>Status</th>
              <th>Priority</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((t, i) => (
              <tr key={t.id}>
                {editing && editing.id === t.id ? (
                  <>
                    <td>{i + 1}</td>
                    <td>
                      <input
                        value={editing.title}
                        onChange={(e) => setEditing({ ...editing, title: e.target.value })}
                      />
                    </td>
                    <td>
                      <select
                        value={editing.status}
                        onChange={(e) => setEditing({ ...editing, status: e.target.value })}
                      >
                        <option>Pending</option>
                        <option>Completed</option>
                      </select>
                    </td>
                    <td>
                      <select
                        value={editing.priority}
                        onChange={(e) => setEditing({ ...editing, priority: e.target.value })}
                      >
                        <option>High</option>
                        <option>Medium</option>
                        <option>Low</option>
                      </select>
                    </td>
                    <td>
                      <button className="icon-btn green" onClick={saveEdit}>✔</button>
                      <button className="icon-btn gray" onClick={() => setEditing(null)}>✖</button>
                    </td>
                  </>
                ) : (
                  <>
                    <td>{i + 1}</td>
                    <td>{t.title}</td>
                    <td>
                      <span
                        className={`badge clickable ${t.status === 'Completed' ? 'green' : 'orange'}`}
                        onClick={() => onToggle(t.id)}
                      >
                        {t.status}
                      </span>
                    </td>
                    <td>
                      <span className={`badge priority-${t.priority.toLowerCase()}`}>
                        {t.priority}
                      </span>
                    </td>
                    <td>
                      <button className="icon-btn blue" onClick={() => startEdit(t)}>✎</button>
                      <button className="icon-btn red" onClick={() => onDelete(t.id)}>🗑</button>
                    </td>
                  </>
                )}
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan="5" className="empty">No tasks found</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default MyTasks