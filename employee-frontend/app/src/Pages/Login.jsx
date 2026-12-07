
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { loginAPI } from '../service/apiService'
import { Eye, EyeOff, ClipboardList, ArrowRight } from 'lucide-react'

const Login = () => {
    const navigate = useNavigate()

    const [data, setData] = useState({
        email: '',
        password: ''
    })

    const [showPassword, setShowPassword] = useState(false)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')

    const handleChange = (e) => {
        setData({ ...data, [e.target.name]: e.target.value })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError('')

        if (!data.email || !data.password) {
            return setError('Please fill all fields')
        }

        try {
            setLoading(true)

            const res = await loginAPI(data)
            console.log('LOGIN USER:', res.data.user)

            sessionStorage.setItem('usertoken', res.data.token)
            sessionStorage.setItem('user', JSON.stringify(res.data.user))

            if (res.data.user.role === 'admin') {
                navigate('/admin')
            } else {
                navigate('/employee')
            }

        } catch (err) {
            setError(err.response?.data?.message || 'Login failed')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="auth-page">
            <div className="auth-card">
                <aside className="auth-visual">
                    <Link to="/login" className="brand">
                        <span className="brand-mark"><ClipboardList size={22} /></span>
                        <span>TaskFlow</span>
                    </Link>
                    <div>
                        <h2>Manage work.<br />Achieve more.</h2>
                        <p>A simple workspace for assignments, progress and team productivity.</p>
                        <div className="visual-dots"><span /><span /><span /></div>
                    </div>
                    <p>Employee Task Management</p>
                </aside>

                <section className="auth-form-side">
                    <div className="auth-form">
                        <p className="auth-kicker">Welcome back</p>
                        <h1>Sign in</h1>
                        <p className="auth-subtitle">Enter your details to continue.</p>

                        {error && <div className="form-error">{error}</div>}

                        <form onSubmit={handleSubmit}>
                            <label className="field">
                                <span>Email address</span>
                                <input
                                    type="email"
                                    name="email"
                                    value={data.email}
                                    onChange={handleChange}
                                    placeholder="you@example.com"
                                />
                            </label>

                            <label className="field">
                                <span>Password</span>
                                <span className="password-wrap">
                                    <input
                                        type={showPassword ? 'text' : 'password'}
                                        name="password"
                                        value={data.password}
                                        onChange={handleChange}
                                        placeholder="Enter your password"
                                    />
                                    <button
                                        type="button"
                                        className="password-toggle"
                                        onClick={() => setShowPassword(!showPassword)}
                                        aria-label="Toggle password"
                                    >
                                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                    </button>
                                </span>
                            </label>

                            <button type="submit" disabled={loading} className="primary-button">
                                {loading ? 'Signing in...' : 'Sign in'}
                                {!loading && <ArrowRight size={18} />}
                            </button>
                        </form>

                        <p className="auth-switch">
                            New to TaskFlow? <Link to="/register">Create account</Link>
                        </p>
                    </div>
                </section>
            </div>
        </div>
    )
}

export default Login
