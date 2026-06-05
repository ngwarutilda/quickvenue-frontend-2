import { Link, useNavigate } from 'react-router-dom'
import { MapPin, LogOut } from 'lucide-react'
import { getUser, getToken, clearAuth } from '../lib/utils'

export default function Navbar() {
  const navigate = useNavigate()
  const token = getToken()
  const user = getUser()
  const logout = () => { clearAuth(); navigate('/') }
  return (
    <header className="bg-white border-b border-gray-100 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 font-bold text-primary text-lg">
          <span className="w-9 h-9 rounded-xl bg-primary text-white grid place-items-center"><MapPin size={18} /></span>
          QuickVenue
        </Link>
        <nav className="flex items-center gap-1 sm:gap-2">
          <Link to="/" className="px-3 py-2 text-sm rounded-xl hover:bg-gray-100">Home</Link>
          <Link to="/about" className="px-3 py-2 text-sm rounded-xl hover:bg-gray-100">About</Link>
          {token && user?.role === 'admin' && (
            <Link to="/admin" className="px-3 py-2 text-sm rounded-xl hover:bg-gray-100">Admin</Link>
          )}
          {!token ? (
            <Link to="/login" className="btn-primary text-sm">Login</Link>
          ) : (
            <div className="flex items-center gap-2">
              <span className="hidden sm:inline text-sm text-textdark">Hi, {user?.name || 'User'}</span>
              <button onClick={logout} className="btn-outline text-sm"><LogOut size={14}/> Logout</button>
            </div>
          )}
        </nav>
      </div>
    </header>
  )
}
