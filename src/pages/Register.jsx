import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { register } from '../api/auth'

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'student' })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()
  const upd = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  const submit = async (e) => {
    e.preventDefault()
    setLoading(true); setError('')
    try {
      const res = await register(form)
      const { token, user } = res.data || res
      if (token) localStorage.setItem('token', token)
      if (user) localStorage.setItem('user', JSON.stringify(user))
      navigate('/')
    } catch (e) { setError(e.message) } finally { setLoading(false) }
  }

  return (
    <div className="max-w-md mx-auto px-4 py-16">
      <div className="card">
        <h1 className="text-2xl font-bold text-textdark">Create your account</h1>
        <p className="text-sm text-gray-500 mb-6">Join QuickVenue.</p>
        <form onSubmit={submit} className="space-y-4">
          <div><label className="label">Name</label><input className="input" required value={form.name} onChange={upd('name')}/></div>
          <div><label className="label">Email</label><input className="input" type="email" required value={form.email} onChange={upd('email')}/></div>
          <div><label className="label">Password</label><input className="input" type="password" required value={form.password} onChange={upd('password')}/></div>
          <div><label className="label">Role</label>
            <select className="input" value={form.role} onChange={upd('role')}>
              <option value="student">Student</option>
              <option value="lecturer">Lecturer</option>
            </select>
          </div>
          {error && <div className="text-sm text-danger">{error}</div>}
          <button disabled={loading} className="btn-primary w-full">{loading ? '...' : 'Register'}</button>
        </form>
        <p className="mt-4 text-sm text-gray-500">Already have an account? <Link to="/login" className="text-primary font-medium">Login</Link></p>
      </div>
    </div>
  )
}
