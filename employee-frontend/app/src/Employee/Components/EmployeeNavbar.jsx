
import React from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { ClipboardList, LayoutDashboard, ListTodo, LogOut } from 'lucide-react'

export default function EmployeeNavbar() {
    const navigate = useNavigate()
    const location = useLocation()
    const user = JSON.parse(sessionStorage.getItem('user') || 'null')

    const logout = () => {
        sessionStorage.clear()
        navigate('/login')
    }

    return (
        <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/95 shadow-sm backdrop-blur-xl">
            <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 sm:px-8 lg:px-10">

                <Link to="/employee" className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-blue-500 text-white shadow-md shadow-indigo-200">
                        <ClipboardList size={24} />
                    </div>
                    <span className="text-2xl font-extrabold tracking-tight text-slate-800">
                        Task<span className="text-indigo-600">Flow.</span>
                    </span>
                </Link>

                <div className="flex items-center gap-2 sm:gap-5">

                    <Link
                        to="/employee"
                        className={`flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold transition ${
                            location.pathname === '/employee'
                                ? 'bg-indigo-50 text-indigo-600'
                                : 'text-slate-600 hover:bg-slate-50 hover:text-indigo-600'
                        }`}
                    >
                        <LayoutDashboard size={18} />
                        <span className="hidden sm:inline">Dashboard</span>
                    </Link>

                    <Link
                        to="/employee/tasks"
                        className={`flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold transition ${
                            location.pathname.includes('/employee/tasks')
                                ? 'bg-indigo-50 text-indigo-600'
                                : 'text-slate-600 hover:bg-slate-50 hover:text-indigo-600'
                        }`}
                    >
                        <ListTodo size={18} />
                        <span>My Tasks</span>
                    </Link>

                    <div className="hidden items-center gap-2 border-l border-slate-200 pl-4 md:flex">
                        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-100 font-bold text-indigo-600">
                            {user?.name?.charAt(0)?.toUpperCase() || 'E'}
                        </div>
                        <span className="max-w-[120px] truncate text-sm font-semibold text-slate-700">
                            {user?.name || 'Employee'}
                        </span>
                    </div>

                    <button
                        onClick={logout}
                        className="flex items-center gap-2 rounded-xl bg-red-50 px-3 py-2.5 text-sm font-semibold text-red-500 transition hover:bg-red-100 hover:text-red-700 sm:px-4"
                    >
                        <LogOut size={18} />
                        <span className="hidden sm:inline">Logout</span>
                    </button>

                </div>
            </nav>
        </header>
    )
}
