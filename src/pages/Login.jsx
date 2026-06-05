import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { login } from '../api/auth'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()
  const location = useLocation()

  const submit = async (e) => {
    e.preventDefault()
    setLoading(true); setError('')
    try {
      const res = await login(email, password)
      const { token, user } = res.data || res
      localStorage.setItem('token', token)
      localStorage.setItem('user', JSON.stringify(user))
      const dest = location.state?.from?.pathname || '/results'
      navigate(dest)
    } catch (e) { setError(e.message) } finally { setLoading(false) }
  }

  return (
    <div className="max-w-md mx-auto px-4 py-16">
      <div className="card">
        <h1 className="text-2xl font-bold text-textdark">Welcome back</h1>
        <p className="text-sm text-gray-500 mb-6">Sign in to find and claim classrooms.</p>
        <form onSubmit={submit} className="space-y-4">
          <div><label className="label">Email</label><input className="input" type="email" required value={email} onChange={e=>setEmail(e.target.value)} /></div>
          <div><label className="label">Password</label><input className="input" type="password" required value={password} onChange={e=>setPassword(e.target.value)} /></div>
          {error && <div className="text-sm text-danger">{error}</div>}
          <button disabled={loading} className="btn-primary w-full">
            {loading && <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin"/>}
            Login
          </button>
        </form>
        <p className="mt-4 text-sm text-gray-500">No account? <Link to="/register" className="text-primary font-medium">Register</Link></p>
      </div>
    </div>
  )
}
