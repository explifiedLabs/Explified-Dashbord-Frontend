import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { login as loginRequest } from '../services/api/authApi'

const initialForm = {
  emailId: '',
  password: '',
}

export default function LoginPage() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState(initialForm)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const isValid = formData.emailId.trim() !== '' && formData.password.trim() !== ''

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (!isValid) {
      setError('Email and password are required')
      return
    }
    setError('')
    setLoading(true)
    try {
      await loginRequest(formData)
      navigate('/dashboard', { replace: true })
    } catch (err) {
      setError(err.message || 'Login failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#0f172a] px-4 py-10">
      <div className="w-full max-w-md rounded-2xl border border-white/10 bg-white/80 p-8 shadow-[0_25px_70px_rgba(15,23,42,0.25)] backdrop-blur-md dark:border-white/5 dark:bg-dark-card/80">
        <h1 className="mb-2 text-2xl font-semibold text-[#0f172a] dark:text-white">Welcome back</h1>
        <p className="mb-6 text-sm text-[#4b5563]">Sign in with your Explified account to continue.</p>
        <form className="space-y-4" onSubmit={handleSubmit}>
          <label className="text-xs font-semibold uppercase tracking-wide text-[#6b7280]">Email</label>
          <input
            className="w-full rounded-xl border border-[#e2e8f0] bg-white px-4 py-3 text-sm shadow-sm transition focus:border-[#0f172a] focus:outline-none"
            type="email"
            name="emailId"
            value={formData.emailId}
            onChange={handleChange}
            autoComplete="email"
            placeholder="you@example.com"
          />
          <label className="text-xs font-semibold uppercase tracking-wide text-[#6b7280]">Password</label>
          <input
            className="w-full rounded-xl border border-[#e2e8f0] bg-white px-4 py-3 text-sm shadow-sm transition focus:border-[#0f172a] focus:outline-none"
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            autoComplete="current-password"
            placeholder="••••••••"
          />
          {error && <p className="text-xs text-red-600">{error}</p>}
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-[#0f172a] px-4 py-3 text-sm font-semibold tracking-wide text-white transition hover:bg-[#0c1627] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? 'Signing in…' : 'Sign in'}
          </button>
        </form>
        <p className="mt-4 text-xs text-[#6b7280]">Need help? Contact your administrator.</p>
      </div>
    </div>
  )
}
