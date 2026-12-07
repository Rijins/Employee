import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getTasksAPI, updateTaskAPI } from '../../service/apiService'
import EmployeeNavbar from '../Components/EmployeeNavbar'
import EmployeeFooter from '../Components/EmployeeFooter'
import { ArrowLeft } from 'lucide-react'

export default function TaskDetails() {
  const { id } = useParams()
  const [task, setTask] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getTasksAPI()
      .then((response) => {
        const allTasks = response.data.tasks || response.data
        setTask(allTasks.find((item) => item._id === id))
      })
      .catch((error) => console.log(error))
      .finally(() => setLoading(false))
  }, [id])

  const changeStatus = async (status) => {
    try {
      await updateTaskAPI(id, { status })
      setTask((previous) => ({ ...previous, status }))
    } catch (error) {
      alert(error.response?.data?.message || 'Unable to update task')
    }
  }

  return (
    <div className="page-shell">
      <EmployeeNavbar />
      <main className="page-main">
        <Link to="/employee/tasks" className="back-link"><ArrowLeft size={16} /> My Tasks</Link>
        {loading ? (
          <div className="simple-card empty-state">Loading task...</div>
        ) : !task ? (
          <div className="simple-card empty-state">Task not found.</div>
        ) : (
          <article className="details-card simple-card">
            <p className="auth-kicker">Task Details</p>
            <h1 style={{ margin: '4px 0 12px', color: '#192033', fontSize: 30 }}>{task.title}</h1>
            <p style={{ margin: 0, color: '#69738a', lineHeight: 1.7 }}>{task.description}</p>

            <div className="details-grid">
              <div className="detail-box">
                <span>Priority</span>
                <strong>{task.priority || 'Medium'}</strong>
              </div>
              <div className="detail-box">
                <span>Assigned to</span>
                <strong>{task.assignedTo?.name || 'You'}</strong>
              </div>
              <div className="detail-box">
                <span>Created</span>
                <strong>{task.createdAt ? new Date(task.createdAt).toLocaleDateString() : 'N/A'}</strong>
              </div>
              <div className="detail-box">
                <span>Current status</span>
                <strong>{task.status}</strong>
              </div>
            </div>

            <label className="field" style={{ marginTop: 22, marginBottom: 0 }}>
              <span>Update task status</span>
              <select value={task.status} onChange={(event) => changeStatus(event.target.value)} className="select-control">
                <option>Pending</option>
                <option>In Progress</option>
                <option>Completed</option>
              </select>
            </label>
          </article>
        )}
      </main>
      <EmployeeFooter />
    </div>
  )
}
