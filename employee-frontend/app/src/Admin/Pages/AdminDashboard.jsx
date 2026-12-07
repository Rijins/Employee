
import React, { useEffect, useState, useCallback } from 'react'
import { Link } from 'react-router-dom'
import {
    LayoutDashboard,
    ListTodo,
    PlusCircle,
    Users,
    CheckCircle,
    Clock,
    ClipboardList,
    LogOut,
    TrendingUp,
    Sparkles,
    ArrowRight,
    RefreshCw,
    CalendarDays,
    AlertCircle
} from 'lucide-react'

import { getDashboardAPI, getTasksAPI } from '../../service/apiService'
import AdminNavbar from '../Components/AdminNavbar'
import AdminFooter from '../Components/AdminFooter'

export default function AdminDashboard() {

    const [stats, setStats] = useState({
        totalTasks: 0,
        completedTasks: 0,
        pendingTasks: 0,
        inProgressTasks: 0
    })

    const [recentTasks, setRecentTasks] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    const user = JSON.parse(sessionStorage.getItem('user') || 'null')

    // LOAD DASHBOARD DATA
    const loadDashboard = useCallback(async () => {
        try {
            setLoading(true)
            setError('')

            const [dashboardRes, tasksRes] = await Promise.all([
                getDashboardAPI(),
                getTasksAPI()
            ])

            const dashboardData = dashboardRes.data.stats || dashboardRes.data

            setStats({
                totalTasks: dashboardData.totalTasks || 0,
                completedTasks: dashboardData.completedTasks || 0,
                pendingTasks: dashboardData.pendingTasks || 0,
                inProgressTasks: dashboardData.inProgressTasks || 0
            })

            const taskData = tasksRes.data.tasks || tasksRes.data
            setRecentTasks(
                Array.isArray(taskData) ? taskData.slice(0, 5) : []
            )

        } catch (err) {
            console.log(err)
            setError('Unable to load dashboard data. Please try again.')
        } finally {
            setLoading(false)
        }
    }, [])

    useEffect(() => {
        loadDashboard()
    }, [loadDashboard])

    // STATISTICS
    const cards = [
        {
            title: 'Total Tasks',
            value: stats.totalTasks,
            icon: ClipboardList,
            color: 'text-blue-600',
            bg: 'bg-blue-100',
            dot: 'bg-blue-500',
            description: 'All created tasks'
        },
        {
            title: 'Completed',
            value: stats.completedTasks,
            icon: CheckCircle,
            color: 'text-emerald-600',
            bg: 'bg-emerald-100',
            dot: 'bg-emerald-500',
            description: 'Successfully completed'
        },
        {
            title: 'Pending',
            value: stats.pendingTasks,
            icon: Clock,
            color: 'text-orange-600',
            bg: 'bg-orange-100',
            dot: 'bg-orange-500',
            description: 'Tasks waiting to start'
        },
        {
            title: 'In Progress',
            value: stats.inProgressTasks,
            icon: ListTodo,
            color: 'text-purple-600',
            bg: 'bg-purple-100',
            dot: 'bg-purple-500',
            description: 'Currently in progress'
        }
    ]

    const completion = stats.totalTasks > 0
        ? Math.round((stats.completedTasks / stats.totalTasks) * 100)
        : 0

    const getStatusStyle = (status) => {
        switch (status) {
            case 'Completed':
                return 'bg-emerald-100 text-emerald-700'
            case 'In Progress':
                return 'bg-blue-100 text-blue-700'
            case 'Pending':
                return 'bg-orange-100 text-orange-700'
            default:
                return 'bg-slate-100 text-slate-600'
        }
    }

    const getPriorityStyle = (priority) => {
        switch (priority) {
            case 'High':
                return 'bg-red-50 text-red-600'
            case 'Medium':
                return 'bg-amber-50 text-amber-600'
            case 'Low':
                return 'bg-green-50 text-green-600'
            default:
                return 'bg-slate-100 text-slate-600'
        }
    }

    return (
        <div className="min-h-screen w-full flex flex-col bg-slate-50">

            {/* ADMIN NAVBAR */}
            <AdminNavbar />

            <main className="w-full flex-1">
                <div className="mx-auto w-full max-w-[1500px] px-4 py-7 sm:px-6 sm:py-9 lg:px-10 lg:py-10">

                    {/* WELCOME BANNER */}
                    <section className="relative w-full overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-700 via-blue-600 to-sky-500 px-6 py-9 text-white shadow-xl shadow-blue-200/50 sm:px-10 sm:py-11 lg:px-12 lg:py-12">

                        <div className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full bg-white/10" />
                        <div className="pointer-events-none absolute -bottom-32 right-1/4 h-64 w-64 rounded-full bg-white/10" />

                        <div className="relative z-10 flex flex-col justify-between gap-8 md:flex-row md:items-center">

                            <div className="max-w-2xl">

                                <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/15 px-4 py-2 text-sm font-medium">
                                    <Sparkles size={17} />
                                    Admin Workspace
                                </div>

                                <h1 className="text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">
                                    Welcome back,
                                    <br />
                                    {user?.name || 'Admin'}!
                                </h1>

                                <p className="mt-4 max-w-xl text-sm leading-7 text-blue-50 sm:text-base">
                                    Manage your team, assign tasks and monitor
                                    overall work progress from one place.
                                </p>

                                <Link
                                    to="/admin/create-task"
                                    className="mt-7 inline-flex items-center gap-3 rounded-xl bg-white px-6 py-3.5 font-bold text-indigo-700 shadow-lg transition duration-300 hover:-translate-y-1 hover:bg-blue-50"
                                >
                                    Create New Task
                                    <PlusCircle size={19} />
                                </Link>

                            </div>

                            <div className="hidden h-40 w-40 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10 backdrop-blur-sm md:flex lg:h-48 lg:w-48">
                                <div className="flex h-28 w-28 items-center justify-center rounded-full bg-white/15 lg:h-36 lg:w-36">
                                    <LayoutDashboard size={75} strokeWidth={1.3} />
                                </div>
                            </div>

                        </div>
                    </section>

                    {/* OVERVIEW */}
                    <section className="mt-10 lg:mt-12">

                        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">

                            <div>
                                <p className="text-sm font-bold uppercase tracking-widest text-indigo-600">
                                    Overview
                                </p>

                                <h2 className="mt-2 text-2xl font-extrabold text-slate-800 sm:text-3xl">
                                    Task Statistics
                                </h2>

                                <p className="mt-2 text-sm text-slate-500 sm:text-base">
                                    Monitor your team's task performance.
                                </p>
                            </div>

                            <button
                                onClick={loadDashboard}
                                disabled={loading}
                                className="inline-flex w-fit items-center gap-2 rounded-xl border border-indigo-200 bg-white px-4 py-2.5 text-sm font-bold text-indigo-600 transition hover:bg-indigo-50 disabled:opacity-50"
                            >
                                <RefreshCw size={17} className={loading ? 'animate-spin' : ''} />
                                Refresh
                            </button>

                        </div>

                        {error && (
                            <div className="mt-5 flex items-center gap-2 rounded-xl bg-red-50 p-4 text-sm text-red-600">
                                <AlertCircle size={18} />
                                {error}
                            </div>
                        )}

                        {/* STATISTICS CARDS */}
                        <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">

                            {cards.map((card) => {
                                const Icon = card.icon

                                return (
                                    <div
                                        key={card.title}
                                        className="group min-w-0 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-lg"
                                    >

                                        <div className="flex items-center justify-between">

                                            <div className={`flex h-14 w-14 items-center justify-center rounded-2xl ${card.bg} transition group-hover:scale-110`}>
                                                <Icon size={27} className={card.color} />
                                            </div>

                                            <div className={`h-2.5 w-2.5 rounded-full ${card.dot}`} />

                                        </div>

                                        <div className="mt-6">
                                            <p className="text-sm font-semibold text-slate-500">
                                                {card.title}
                                            </p>

                                            <h3 className="mt-2 text-4xl font-extrabold text-slate-800">
                                                {loading ? '...' : card.value}
                                            </h3>

                                            <p className="mt-2 text-xs font-medium text-slate-400">
                                                {card.description}
                                            </p>
                                        </div>

                                    </div>
                                )
                            })}

                        </div>
                    </section>

                    {/* TASK COMPLETION */}
                    <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">

                        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">

                            <div className="flex items-center gap-4">
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                                    <TrendingUp size={24} />
                                </div>

                                <div>
                                    <h3 className="text-lg font-bold text-slate-800">
                                        Overall Task Completion
                                    </h3>
                                    <p className="mt-1 text-sm text-slate-500">
                                        Your team's overall progress
                                    </p>
                                </div>
                            </div>

                            <span className="text-3xl font-extrabold text-indigo-600">
                                {loading ? '...' : `${completion}%`}
                            </span>

                        </div>

                        <div className="mt-7 h-3 w-full overflow-hidden rounded-full bg-slate-100">
                            <div
                                className="h-full rounded-full bg-gradient-to-r from-indigo-600 to-sky-500 transition-all duration-700"
                                style={{ width: `${completion}%` }}
                            />
                        </div>

                        <p className="mt-3 text-xs font-medium text-slate-400">
                            {stats.completedTasks} of {stats.totalTasks} tasks completed
                        </p>

                    </section>

                    {/* QUICK ACTIONS */}
                    <section className="mt-8">

                        <div>
                            <p className="text-sm font-bold uppercase tracking-widest text-indigo-600">
                                Management
                            </p>
                            <h2 className="mt-2 text-2xl font-extrabold text-slate-800">
                                Quick Actions
                            </h2>
                        </div>

                        <div className="mt-6 grid gap-5 md:grid-cols-3">

                            <Link
                                to="/admin/create-task"
                                className="group rounded-2xl bg-gradient-to-br from-indigo-600 to-blue-600 p-7 text-white shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                            >
                                <PlusCircle size={32} />
                                <h3 className="mt-5 text-xl font-bold">
                                    Create New Task
                                </h3>
                                <p className="mt-2 text-sm text-indigo-100">
                                    Assign new work to your employees.
                                </p>
                                <div className="mt-5 flex items-center gap-2 text-sm font-bold">
                                    Get Started <ArrowRight size={17} className="transition group-hover:translate-x-1" />
                                </div>
                            </Link>

                            <Link
                                to="/admin/tasks"
                                className="group rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-lg"
                            >
                                <ClipboardList size={32} className="text-indigo-600" />
                                <h3 className="mt-5 text-xl font-bold text-slate-800">
                                    Manage All Tasks
                                </h3>
                                <p className="mt-2 text-sm text-slate-500">
                                    View, update and delete assigned tasks.
                                </p>
                                <div className="mt-5 flex items-center gap-2 text-sm font-bold text-indigo-600">
                                    View Tasks <ArrowRight size={17} className="transition group-hover:translate-x-1" />
                                </div>
                            </Link>

                            <Link
                                to="/admin/employees"
                                className="group rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-lg"
                            >
                                <Users size={32} className="text-indigo-600" />
                                <h3 className="mt-5 text-xl font-bold text-slate-800">
                                    Manage Employees
                                </h3>
                                <p className="mt-2 text-sm text-slate-500">
                                    View your registered employees.
                                </p>
                                <div className="mt-5 flex items-center gap-2 text-sm font-bold text-indigo-600">
                                    View Employees <ArrowRight size={17} className="transition group-hover:translate-x-1" />
                                </div>
                            </Link>

                        </div>
                    </section>

                    {/* RECENT TASKS */}
                    <section className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">

                        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                            <div>
                                <p className="text-sm font-bold uppercase tracking-widest text-indigo-600">
                                    Latest Activity
                                </p>
                                <h2 className="mt-2 text-xl font-extrabold text-slate-800 sm:text-2xl">
                                    Recent Tasks
                                </h2>
                                <p className="mt-1 text-sm text-slate-500">
                                    Recently created tasks in your workspace.
                                </p>
                            </div>

                            <Link
                                to="/admin/tasks"
                                className="inline-flex items-center gap-2 text-sm font-bold text-indigo-600 hover:text-indigo-800"
                            >
                                View All <ArrowRight size={17} />
                            </Link>
                        </div>

                        {loading ? (
                            <p className="py-10 text-center text-sm text-slate-500">
                                Loading tasks...
                            </p>
                        ) : recentTasks.length === 0 ? (
                            <div className="py-12 text-center">
                                <ClipboardList size={42} className="mx-auto text-slate-300" />
                                <h3 className="mt-3 font-bold text-slate-700">
                                    No tasks created yet
                                </h3>
                                <p className="mt-1 text-sm text-slate-500">
                                    Create your first task to get started.
                                </p>
                            </div>
                        ) : (
                            <div className="mt-6 space-y-3">
                                {recentTasks.map((task) => (
                                    <div
                                        key={task._id}
                                        className="flex flex-col justify-between gap-4 rounded-xl border border-slate-100 p-4 transition hover:border-indigo-200 hover:bg-indigo-50/40 sm:flex-row sm:items-center"
                                    >
                                        <div className="min-w-0">
                                            <h3 className="truncate font-bold text-slate-800">
                                                {task.title}
                                            </h3>

                                            <p className="mt-1 line-clamp-1 text-sm text-slate-500">
                                                {task.description || 'No description available'}
                                            </p>

                                            <p className="mt-2 flex items-center gap-2 text-xs text-slate-400">
                                                <CalendarDays size={14} />
                                                {task.createdAt
                                                    ? new Date(task.createdAt).toLocaleDateString()
                                                    : 'Date unavailable'}
                                            </p>
                                        </div>

                                        <div className="flex flex-wrap items-center gap-2">
                                            <span className={`rounded-full px-3 py-1.5 text-xs font-bold ${getPriorityStyle(task.priority)}`}>
                                                {task.priority || 'Normal'}
                                            </span>

                                            <span className={`rounded-full px-3 py-1.5 text-xs font-bold ${getStatusStyle(task.status)}`}>
                                                {task.status}
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}

                    </section>

                </div>
            </main>

            <AdminFooter />

        </div>
    )
}
