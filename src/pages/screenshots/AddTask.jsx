import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function AddTask({ onAdd }) {
  const [title, setTitle] = useState('')
  const [status, setStatus] = useState('Pending')
  const [priority, setPriority] = useState('Medium')
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!title.trim()) return
    onAdd({ title, status, priority })
    navigate('/tasks')
  }

  return (
    <div className="page">
      <div className="form-card">
        <h1>Add New Task</h1>
        <form onSubmit={handleSubmit}>
          <label>Task Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter task title"
          />

          <label>Status</label>
          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            <option>Pending</option>
            <option>Completed</option>
          </select>

          <label>Priority</label>
          <select value={priority} onChange={(e) => setPriority(e.target.value)}>
            <option>High</option>
            <option>Medium</option>
            <option>Low</option>
          </select>

          <button type="submit" className="btn full">Add Task</button>
        </form>
      </div>
    </div>
  )
}

export default AddTask