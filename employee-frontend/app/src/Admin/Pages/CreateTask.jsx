import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { createTaskAPI, getEmployeesAPI } from '../../service/apiService'
import AdminNavbar from '../Components/AdminNavbar'
import AdminFooter from '../Components/AdminFooter'
import { ArrowLeft, Plus } from 'lucide-react'

export default function CreateTask() {
  const navigate = useNavigate()
  const [employees, setEmployees] = useState([])
  const [form, setForm] = useState({ title: '', description: '', priority: 'Medium', assignedTo: '' })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    getEmployeesAPI()
      .then((response) => setEmployees(response.data.employees || response.data))
      .catch((requestError) => setError(requestError.response?.data?.message || 'Unable to load employees'))
  }, [])

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    if (!form.title.trim() || !form.description.trim() || !form.assignedTo) {
      setError('Please complete all fields')
      return
    }

    try {
      setLoading(true)
      await createTaskAPI(form)
      navigate('/admin/tasks')
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Unable to create task')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="page-shell">
      <AdminNavbar />
      <main className="page-main">
        <Link to="/admin/tasks" className="back-link"><ArrowLeft size={16} /> All Tasks</Link>
        <div className="create-card simple-card">
          <div className="page-heading" style={{ marginBottom: 24 }}>
            <div>
              <h1>Create Task</h1>
              <p>Assign clear work to a team member.</p>
            </div>
          </div>

          {error && <div className="form-error">{error}</div>}

          <form onSubmit={handleSubmit}>
            <label className="field">
              <span>Task title</span>
              <input value={form.title} onChange={(event) => setForm({ ...form, title: event.target.value })} placeholder="Enter task title" />
            </label>
            <label className="field">
              <span>Description</span>
              <textarea value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} placeholder="Describe the task..." />
            </label>
            <div className="details-grid">
              <label className="field">
                <span>Priority</span>
                <select value={form.priority} onChange={(event) => setForm({ ...form, priority: event.target.value })}>
                  <option>Low</option>
                  <option>Medium</option>
                  <option>High</option>
                </select>
              </label>
              <label className="field">
                <span>Assign employee</span>
                <select value={form.assignedTo} onChange={(event) => setForm({ ...form, assignedTo: event.target.value })}>
                  <option value="">Select employee</option>
                  {employees.map((employee) => (
                    <option key={employee._id || employee.id} value={employee._id || employee.id}>
                      {employee.name} ({employee.email})
                    </option>
                  ))}
                </select>
              </label>
            </div>
            <button type="submit" className="primary-button" disabled={loading}>
              <Plus size={18} /> {loading ? 'Creating...' : 'Create Task'}
            </button>
          </form>
        </div>
      </main>
      <AdminFooter />
    </div>
  )
}
