import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getTasksAPI, updateTaskAPI } from '../../service/apiService'
import EmployeeNavbar from '../Components/EmployeeNavbar'
import EmployeeFooter from '../Components/EmployeeFooter'
import { ArrowLeft, ArrowRight } from 'lucide-react'

export default function MyTask() {
  const [tasks, setTasks] = useState([])
  const [filter, setFilter] = useState('All')
  const [loading, setLoading] = useState(true)

  const fetchTasks = async () => {
    try {
      setLoading(true)
      const response = await getTasksAPI(filter === 'All' ? '' : filter)
      setTasks(response.data.tasks || response.data)
    } catch (error) {
      console.log(error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchTasks() }, [filter])

  const changeStatus = async (id, status) => {
    try {
      await updateTaskAPI(id, { status })
      fetchTasks()
    } catch (error) {
      alert(error.response?.data?.message || 'Unable to update status')
    }
  }

  const statusClass = (value) => {
    if (value === 'Completed') return 'status-completed'
    if (value === 'In Progress') return 'status-progress'
    return 'status-pending'
  }

  return (
    <div className="page-shell">
      <EmployeeNavbar />
      <main className="page-main">
        <Link to="/employee" className="back-link"><ArrowLeft size={16} /> Dashboard</Link>
        <div className="page-heading">
          <div>
            <h1>My Tasks</h1>
            <p>View assignments and update your progress.</p>
          </div>
        </div>

        <div className="filter-row">
          {['All', 'Pending', 'In Progress', 'Completed'].map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setFilter(item)}
              className={`filter-button ${filter === item ? 'active' : ''}`}
            >
              {item}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="simple-card empty-state">Loading tasks...</div>
        ) : tasks.length === 0 ? (
          <div className="simple-card empty-state">No tasks assigned yet.</div>
        ) : (
          <div className="task-grid">
            {tasks.map((task) => (
              <article key={task._id} className="task-card simple-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12 }}>
                  <h3>{task.title}</h3>
                  <span className={`priority-badge priority-${(task.priority || 'medium').toLowerCase()}`}>
                    {task.priority || 'Medium'}
                  </span>
                </div>
                <p>{task.description}</p>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, marginTop: 18 }}>
                  <span className={`status-badge ${statusClass(task.status)}`}>{task.status}</span>
                  <select
                    value={task.status}
                    onChange={(event) => changeStatus(task._id, event.target.value)}
                    className="select-control"
                    style={{ width: '150px', height: '38px', padding: '0 10px', fontSize: 13 }}
                  >
                    <option>Pending</option>
                    <option>In Progress</option>
                    <option>Completed</option>
                  </select>
                </div>
                <Link to={`/employee/task/${task._id}`} className="back-link" style={{ margin: '16px 0 0' }}>
                  View details <ArrowRight size={16} />
                </Link>
              </article>
            ))}
          </div>
        )}
      </main>
      <EmployeeFooter />
    </div>
  )
}
