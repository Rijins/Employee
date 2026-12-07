import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getEmployeesAPI } from '../../service/apiService'
import AdminNavbar from '../Components/AdminNavbar'
import AdminFooter from '../Components/AdminFooter'
import { ArrowLeft, Mail } from 'lucide-react'

export default function Employee() {
  const [employees, setEmployees] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getEmployeesAPI()
      .then((response) => setEmployees(response.data.employees || response.data))
      .catch((error) => console.log(error))
      .finally(() => setLoading(false))
  }, [])

  return (
    <div className="page-shell">
      <AdminNavbar />
      <main className="page-main">
        <Link to="/admin" className="back-link"><ArrowLeft size={16} /> Dashboard</Link>
        <div className="page-heading">
          <div>
            <h1>Employees</h1>
            <p>View registered team members.</p>
          </div>
        </div>

        {loading ? (
          <div className="simple-card empty-state">Loading employees...</div>
        ) : employees.length === 0 ? (
          <div className="simple-card empty-state">No employees registered yet.</div>
        ) : (
          <div className="employee-grid">
            {employees.map((employee) => (
              <article key={employee._id || employee.id} className="employee-card simple-card">
                <div className="employee-avatar">{employee.name?.charAt(0)?.toUpperCase() || 'E'}</div>
                <h3>{employee.name}</h3>
                <p><Mail size={15} /> {employee.email}</p>
              </article>
            ))}
          </div>
        )}
      </main>
      <AdminFooter />
    </div>
  )
}
