import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { registerAPI } from '../service/apiService'
import { Eye, EyeOff, ClipboardList, ArrowRight } from 'lucide-react'

export default function Register() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')

    if (!form.name.trim() || !form.email.trim() || !form.password) {
      setError('Please fill all fields')
      return
    }

    if (form.password.length < 6) {
      setError('Password must contain at least 6 characters')
      return
    }

    try {
      setLoading(true)
      await registerAPI(form)
      navigate('/login')
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Registration failed')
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
            <h2>Join your<br />team today.</h2>
            <p>Create your account and keep every assignment organized in one place.</p>
            <div className="visual-dots"><span /><span /><span /></div>
          </div>
          <p>Employee Task Management</p>
        </aside>

        <section className="auth-form-side">
          <div className="auth-form">
            <p className="auth-kicker">Get started</p>
            <h1>Create account</h1>
            <p className="auth-subtitle">Register as an employee to continue.</p>

            {error && <div className="form-error">{error}</div>}

            <form onSubmit={handleSubmit}>
              <label className="field">
                <span>Full name</span>
                <input
                  type="text"
                  value={form.name}
                  onChange={(event) => setForm({ ...form, name: event.target.value })}
                  placeholder="Enter your name"
                />
              </label>

              <label className="field">
                <span>Email address</span>
                <input
                  type="email"
                  value={form.email}
                  onChange={(event) => setForm({ ...form, email: event.target.value })}
                  placeholder="you@example.com"
                />
              </label>

              <label className="field">
                <span>Password</span>
                <span className="password-wrap">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={form.password}
                    onChange={(event) => setForm({ ...form, password: event.target.value })}
                    placeholder="Minimum 6 characters"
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
                {loading ? 'Creating account...' : 'Create account'}
                {!loading && <ArrowRight size={18} />}
              </button>
            </form>

            <p className="auth-switch">
              Already have an account? <Link to="/login">Sign in</Link>
            </p>
          </div>
        </section>
      </div>
    </div>
  )
}
