import { useState, useEffect } from 'react'
import { Link, useParams, useNavigate } from 'react-router-dom'
import { getPlayerById } from '../api/players'
import { useAuth } from '../context/AuthContext'
import Spinner from '../components/Spinner'

const POSITION_COLOR = {
  GOALKEEPER: 'bg-yellow-100 text-yellow-800',
  DEFENDER:   'bg-blue-100 text-blue-800',
  MIDFIELDER: 'bg-purple-100 text-purple-800',
  FORWARD:    'bg-red-100 text-red-800',
}

function calcAge(dob) {
  if (!dob) return null
  return Math.floor((Date.now() - new Date(dob)) / (1000 * 60 * 60 * 24 * 365.25))
}

function Stat({ label, value }) {
  if (!value) return null
  return (
    <div className="text-center">
      <div className="text-lg font-bold text-gray-900">{value}</div>
      <div className="text-xs text-gray-500 mt-0.5">{label}</div>
    </div>
  )
}

export default function PlayerDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user } = useAuth()
  const canManage = user && ['SCOUT', 'CLUB', 'ADMIN'].includes(user.role)
  const [player, setPlayer] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    getPlayerById(id)
      .then(({ data }) => setPlayer(data))
      .catch(() => setError('Player not found.'))
      .finally(() => setLoading(false))
  }, [id])

  if (loading) return <div className="flex justify-center py-20"><Spinner /></div>
  if (error) return (
    <div className="text-center py-20">
      <p className="text-5xl mb-4">😕</p>
      <p className="text-gray-600">{error}</p>
      <button onClick={() => navigate(-1)} className="mt-4 btn-secondary">Go back</button>
    </div>
  )

  const age = calcAge(player.dateOfBirth)

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <button onClick={() => navigate(-1)} className="text-sm text-gray-500 hover:text-gray-700 flex items-center gap-1">
          ← Back
        </button>
        {canManage && (
          <Link to={`/players/${id}/edit`} className="btn-secondary text-sm">
            Edit profile
          </Link>
        )}
      </div>

      <div className="card">
        {/* Header */}
        <div className="flex items-start gap-6">
          <div className="w-24 h-24 rounded-full bg-brand-100 flex items-center justify-center text-4xl flex-shrink-0 overflow-hidden">
            {player.photoUrl
              ? <img src={player.photoUrl} alt="" className="w-full h-full object-cover" />
              : '🧑'}
          </div>

          <div className="flex-1">
            <div className="flex items-center flex-wrap gap-2">
              <h1 className="text-2xl font-bold text-gray-900">
                {player.firstName} {player.lastName}
              </h1>
              {player.position && (
                <span className={`badge ${POSITION_COLOR[player.position]}`}>{player.position}</span>
              )}
              {player.isAvailable && (
                <span className="badge bg-brand-100 text-brand-800">Available</span>
              )}
            </div>

            <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-sm text-gray-500">
              {player.nationality && <span>🌍 {player.nationality}</span>}
              {age && <span>🎂 {age} years old</span>}
              {player.currentClub && <span>🏟 {player.currentClub}</span>}
            </div>
          </div>
        </div>

        {/* Stats row */}
        <div className="mt-6 grid grid-cols-3 gap-4 py-4 border-y border-gray-100">
          <Stat label="Height" value={player.height ? `${player.height} cm` : null} />
          <Stat label="Weight" value={player.weight ? `${player.weight} kg` : null} />
          <Stat
            label="Preferred foot"
            value={player.preferredFoot
              ? { LEFT: 'Left', RIGHT: 'Right', BOTH: 'Both' }[player.preferredFoot]
              : null}
          />
        </div>

        {/* Bio */}
        {player.bio && (
          <div className="mt-6">
            <h2 className="text-sm font-semibold text-gray-700 uppercase tracking-wide mb-2">About</h2>
            <p className="text-gray-700 leading-relaxed whitespace-pre-line">{player.bio}</p>
          </div>
        )}

        {/* Video */}
        {player.videoUrl && (
          <div className="mt-6">
            <h2 className="text-sm font-semibold text-gray-700 uppercase tracking-wide mb-2">Highlight video</h2>
            <a
              href={player.videoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-brand-600 hover:underline text-sm"
            >
              ▶ Watch video
            </a>
          </div>
        )}

        {/* Share link for scouts/clubs */}
        {canManage && player.publicToken && (
          <div className="mt-6 p-4 bg-gray-50 rounded-xl">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
              Player's private link
            </p>
            <p className="text-xs text-gray-500 mb-3">
              Share this link with the player so they can view their own profile without registering.
            </p>
            <div className="flex gap-2 items-center">
              <code className="text-xs text-brand-700 bg-brand-50 px-2 py-1 rounded flex-1 truncate">
                {window.location.origin}/player-profile/{player.publicToken}
              </code>
              <button
                onClick={() => navigator.clipboard.writeText(
                  `${window.location.origin}/player-profile/${player.publicToken}`
                )}
                className="btn-secondary text-xs px-3 py-1.5 flex-shrink-0"
              >
                Copy
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
