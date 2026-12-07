import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getTasksAPI, updateTaskAPI, deleteTaskAPI } from '../../service/apiService'
import AdminNavbar from '../Components/AdminNavbar'
import AdminFooter from '../Components/AdminFooter'
import { ArrowLeft, Plus, Trash2 } from 'lucide-react'

export default function AllTask() {
  const [tasks, setTasks] = useState([])
  const [status, setStatus] = useState('All')
  const [loading, setLoading] = useState(true)

  const fetchTasks = async () => {
    try {
      setLoading(true)
      const response = await getTasksAPI(status === 'All' ? '' : status)
      setTasks(response.data.tasks || response.data)
    } catch (error) {
      console.log(error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchTasks() }, [status])

  const changeStatus = async (id, newStatus) => {
    try {
      await updateTaskAPI(id, { status: newStatus })
      fetchTasks()
    } catch (error) {
      alert(error.response?.data?.message || 'Unable to update task')
    }
  }

  const removeTask = async (id) => {
    if (!window.confirm('Delete this task?')) return
    try {
      await deleteTaskAPI(id)
      fetchTasks()
    } catch (error) {
      alert(error.response?.data?.message || 'Unable to delete task')
    }
  }

  const statusClass = (value) => {
    if (value === 'Completed') return 'status-completed'
    if (value === 'In Progress') return 'status-progress'
    return 'status-pending'
  }

  return (
    <div className="page-shell">
      <AdminNavbar />
      <main className="page-main">
        <Link to="/admin" className="back-link"><ArrowLeft size={16} /> Dashboard</Link>
        <div className="page-heading">
          <div>
            <h1>All Tasks</h1>
            <p>Review assignments and update task progress.</p>
          </div>
          <Link to="/admin/create-task" className="primary-button" style={{ width: 'auto', height: '44px', padding: '0 16px', textDecoration: 'none' }}>
            <Plus size={18} /> Create Task
          </Link>
        </div>

        <div className="filter-row">
          {['All', 'Pending', 'In Progress', 'Completed'].map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setStatus(item)}
              className={`filter-button ${status === item ? 'active' : ''}`}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="table-wrap">
          {loading ? (
            <div className="empty-state">Loading tasks...</div>
          ) : tasks.length === 0 ? (
            <div className="empty-state">No tasks found.</div>
          ) : (
            <table className="task-table">
              <thead>
                <tr>
                  <th>Task</th>
                  <th>Employee</th>
                  <th>Priority</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {tasks.map((task) => (
                  <tr key={task._id}>
                    <td>
                      <strong style={{ display: 'block', color: '#252d40' }}>{task.title}</strong>
                      <span style={{ display: 'block', marginTop: 4 }}>{task.description}</span>
                    </td>
                    <td>{task.assignedTo?.name || 'Not assigned'}</td>
                    <td>
                      <span className={`priority-badge priority-${(task.priority || 'medium').toLowerCase()}`}>
                        {task.priority || 'Medium'}
                      </span>
                    </td>
                    <td>
                      <select
                        value={task.status}
                        onChange={(event) => changeStatus(task._id, event.target.value)}
                        className={`status-badge ${statusClass(task.status)}`}
                        style={{ border: 0, height: '34px', padding: '0 8px' }}
                      >
                        <option>Pending</option>
                        <option>In Progress</option>
                        <option>Completed</option>
                      </select>
                    </td>
                    <td>
                      <button
                        type="button"
                        onClick={() => removeTask(task._id)}
                        style={{ border: 0, borderRadius: 8, background: '#fff0f0', color: '#b94a4a', padding: 8 }}
                        aria-label="Delete task"
                      >
                        <Trash2 size={17} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </main>
      <AdminFooter />
    </div>
  )
}
