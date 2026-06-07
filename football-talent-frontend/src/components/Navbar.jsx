import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const ROLE_LABEL = { PLAYER: 'Player', SCOUT: 'Scout', CLUB: 'Club', ADMIN: 'Admin' }
const ROLE_COLOR = {
  PLAYER: 'bg-brand-100 text-brand-800',
  SCOUT:  'bg-blue-100 text-blue-800',
  CLUB:   'bg-purple-100 text-purple-800',
  ADMIN:  'bg-red-100 text-red-800',
}

export default function Navbar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate('/login')
  }

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 font-bold text-brand-700 text-lg">
          <span className="text-2xl">⚽</span>
          <span>FootballTalent</span>
        </Link>

        <div className="flex items-center gap-4">
          <Link to="/players" className="text-sm text-gray-600 hover:text-brand-700 font-medium">
            Players
          </Link>

          {user ? (
            <>
              <span className={`badge ${ROLE_COLOR[user.role]}`}>
                {ROLE_LABEL[user.role]}
              </span>
              <span className="text-sm text-gray-500 hidden sm:block">{user.email}</span>
              <button onClick={handleLogout} className="btn-secondary text-xs px-3 py-1.5">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-sm text-gray-600 hover:text-brand-700 font-medium">
                Login
              </Link>
              <Link to="/register" className="btn-primary text-xs px-3 py-1.5">
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}
