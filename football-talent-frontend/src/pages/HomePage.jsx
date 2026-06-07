import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function HomePage() {
  const { user } = useAuth()

  return (
    <div className="max-w-6xl mx-auto px-4">
      {/* Hero */}
      <section className="py-20 text-center">
        <div className="text-7xl mb-6">⚽</div>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 leading-tight">
          Find Football{' '}
          <span className="text-brand-600">Talent</span>
        </h1>
        <p className="mt-4 text-lg text-gray-500 max-w-xl mx-auto">
          Connecting players with scouts and clubs worldwide.
          Create your profile, get discovered.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
          <Link to="/players" className="btn-primary text-base px-6 py-3">
            Browse Players
          </Link>
          {!user && (
            <Link to="/register" className="btn-secondary text-base px-6 py-3">
              Create Account
            </Link>
          )}
          {user?.role === 'PLAYER' && (
            <Link to="/profile" className="btn-secondary text-base px-6 py-3">
              My Profile
            </Link>
          )}
        </div>
      </section>

      {/* Feature cards */}
      <section className="pb-20 grid sm:grid-cols-3 gap-6">
        {[
          {
            icon: '🧑‍⚽',
            title: 'For Players',
            desc: 'Create a detailed profile with stats, position, and highlight video. Get found by scouts.',
          },
          {
            icon: '🔍',
            title: 'For Scouts',
            desc: 'Search and filter thousands of players by position, age, nationality, and availability.',
          },
          {
            icon: '🏟',
            title: 'For Clubs',
            desc: 'Find the perfect addition to your squad. Browse available players and contact them directly.',
          },
        ].map((f) => (
          <div key={f.title} className="card text-center">
            <div className="text-4xl mb-3">{f.icon}</div>
            <h3 className="font-bold text-gray-900">{f.title}</h3>
            <p className="mt-2 text-sm text-gray-500">{f.desc}</p>
          </div>
        ))}
      </section>
    </div>
  )
}
