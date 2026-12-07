
import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'

import Login from './Pages/Login'
import Register from './Pages/Register'

import AdminDashboard from './Admin/Pages/AdminDashboard'
import AllTask from './Admin/Pages/AllTask'
import CreateTask from './Admin/Pages/CreateTask'
import Employee from './Admin/Pages/Employee'

import EmployeeDashboard from './Employee/Employee/EmployeeDashboard'
import MyTask from './Employee/Employee/MyTask'
import TaskDetails from './Employee/Employee/TaskDetails'

// PROTECTED ROUTE
const ProtectedRoute = ({ children, role }) => {
    const token = sessionStorage.getItem('usertoken')
    const user = JSON.parse(sessionStorage.getItem('user') || 'null')

    if (!token || !user) {
        return <Navigate to="/login" replace />
    }

    if (role && user.role !== role) {
        return <Navigate to={user.role === 'admin' ? '/admin' : '/employee'} replace />
    }

    return children
}

function App() {
    return (
        <BrowserRouter>
            <Routes>

                <Route path="/" element={<Navigate to="/login" />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />

                {/* ADMIN ROUTES */}
                <Route path="/admin" element={
                    <ProtectedRoute role="admin">
                        <AdminDashboard />
                    </ProtectedRoute>
                } />

                <Route path="/admin/tasks" element={
                    <ProtectedRoute role="admin">
                        <AllTask />
                    </ProtectedRoute>
                } />

                <Route path="/admin/create-task" element={
                    <ProtectedRoute role="admin">
                        <CreateTask />
                    </ProtectedRoute>
                } />

                <Route path="/admin/employees" element={
                    <ProtectedRoute role="admin">
                        <Employee />
                    </ProtectedRoute>
                } />

                {/* EMPLOYEE ROUTES */}
                <Route path="/employee" element={
                    <ProtectedRoute role="employee">
                        <EmployeeDashboard />
                    </ProtectedRoute>
                } />

                <Route path="/employee/tasks" element={
                    <ProtectedRoute role="employee">
                        <MyTask />
                    </ProtectedRoute>
                } />

                <Route path="/employee/task/:id" element={
                    <ProtectedRoute role="employee">
                        <TaskDetails />
                    </ProtectedRoute>
                } />

                <Route path="*" element={<Navigate to="/login" />} />

            </Routes>
        </BrowserRouter>
    )
}

export default App
