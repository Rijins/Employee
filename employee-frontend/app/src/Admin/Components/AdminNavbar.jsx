
import React from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import {
    ClipboardList,
    LayoutDashboard,
    ListTodo,
    PlusCircle,
    Users,
    LogOut,
    ShieldCheck
} from 'lucide-react'

export default function AdminNavbar() {

    const navigate = useNavigate()
    const location = useLocation()
    const user = JSON.parse(sessionStorage.getItem('user') || 'null')

    const logout = () => {
        sessionStorage.clear()
        navigate('/login')
    }

    const navLinks = [
        { name: 'Dashboard', path: '/admin', icon: LayoutDashboard },
        { name: 'All Tasks', path: '/admin/tasks', icon: ListTodo },
        { name: 'Create Task', path: '/admin/create-task', icon: PlusCircle },
        { name: 'Employees', path: '/admin/employees', icon: Users }
    ]

    return (
        <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/95 shadow-sm backdrop-blur-xl">

            <nav className="mx-auto flex max-w-[1500px] flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-10">

                {/* LOGO */}
                <Link to="/admin" className="flex items-center gap-3">

                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-blue-500 text-white shadow-md shadow-indigo-200">
                        <ClipboardList size={24} />
                    </div>

                    <div>
                        <h1 className="text-2xl font-extrabold tracking-tight text-slate-800">
                            Task<span className="text-indigo-600">Flow.</span>
                        </h1>
                        <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
                            Admin Portal
                        </p>
                    </div>

                </Link>

                {/* NAV LINKS */}
                <div className="flex flex-wrap items-center gap-1 sm:gap-2">

                    {navLinks.map((link) => {
                        const Icon = link.icon

                        const active = link.path === '/admin'
                            ? location.pathname === '/admin'
                            : location.pathname.startsWith(link.path)

                        return (
                            <Link
                                key={link.path}
                                to={link.path}
                                className={`flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold transition ${
                                    active
                                        ? 'bg-indigo-50 text-indigo-600'
                                        : 'text-slate-600 hover:bg-slate-50 hover:text-indigo-600'
                                }`}
                            >
                                <Icon size={18} />
                                <span className="hidden sm:inline">{link.name}</span>
                            </Link>
                        )
                    })}

                </div>

                {/* PROFILE AND LOGOUT */}
                <div className="flex items-center gap-3">

                    <div className="hidden items-center gap-2 border-l border-slate-200 pl-4 md:flex">

                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-100 text-indigo-600">
                            <ShieldCheck size={20} />
                        </div>

                        <div>
                            <p className="max-w-[120px] truncate text-sm font-bold text-slate-700">
                                {user?.name || 'Admin'}
                            </p>
                            <p className="text-xs text-slate-400">Administrator</p>
                        </div>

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
