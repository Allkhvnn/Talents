import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { getPlayerByPublicToken } from '../api/players'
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

export default function PlayerPublicViewPage() {
  const { publicToken } = useParams()
  const [player, setPlayer] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    getPlayerByPublicToken(publicToken)
      .then(({ data }) => setPlayer(data))
      .catch(() => setError('Profile not found or the link is invalid.'))
      .finally(() => setLoading(false))
  }, [publicToken])

  if (loading) return <div className="flex justify-center py-20"><Spinner /></div>

  if (error) return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4">
      <p className="text-5xl mb-4">😕</p>
      <p className="text-gray-600 font-medium">{error}</p>
      <p className="mt-2 text-sm text-gray-400">
        This link may have expired or the profile was removed.
      </p>
    </div>
  )

  const age = calcAge(player.dateOfBirth)

  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      {/* Platform badge */}
      <div className="text-center mb-6">
        <span className="inline-flex items-center gap-1.5 text-sm text-gray-400">
          <span>⚽</span> Football Talent Platform
        </span>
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
            <div className="flex flex-wrap items-center gap-2">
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

        {/* Stats */}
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
            <h2 className="text-sm font-semibold text-gray-700 uppercase tracking-wide mb-2">
              Highlight video
            </h2>
            <a
              href={player.videoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-brand-600 hover:underline text-sm font-medium"
            >
              ▶ Watch video
            </a>
          </div>
        )}

        {/* Info note */}
        <div className="mt-6 p-4 bg-gray-50 rounded-lg text-xs text-gray-400 text-center">
          This profile was shared with you by a scout or club via Football Talent Platform.
        </div>
      </div>
    </div>
  )
}
