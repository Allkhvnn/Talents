import { Link } from 'react-router-dom'

const POSITION_COLOR = {
  GOALKEEPER: 'bg-yellow-100 text-yellow-800',
  DEFENDER:   'bg-blue-100 text-blue-800',
  MIDFIELDER: 'bg-purple-100 text-purple-800',
  FORWARD:    'bg-red-100 text-red-800',
}

const FOOT_LABEL = { LEFT: 'Left', RIGHT: 'Right', BOTH: 'Both' }

function calcAge(dob) {
  if (!dob) return null
  const diff = Date.now() - new Date(dob).getTime()
  return Math.floor(diff / (1000 * 60 * 60 * 24 * 365.25))
}

export default function PlayerCard({ player }) {
  const age = calcAge(player.dateOfBirth)

  return (
    <Link to={`/players/${player.id}`} className="card hover:shadow-md transition-shadow block">
      <div className="flex items-start gap-4">
        <div className="w-14 h-14 rounded-full bg-brand-100 flex items-center justify-center text-2xl flex-shrink-0">
          {player.photoUrl
            ? <img src={player.photoUrl} alt="" className="w-full h-full rounded-full object-cover" />
            : '🧑'}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="font-semibold text-gray-900">
              {player.firstName} {player.lastName}
            </h3>
            {player.position && (
              <span className={`badge ${POSITION_COLOR[player.position]}`}>
                {player.position}
              </span>
            )}
            {player.isAvailable && (
              <span className="badge bg-brand-100 text-brand-800">Available</span>
            )}
          </div>

          <div className="mt-1 flex flex-wrap gap-x-4 gap-y-0.5 text-sm text-gray-500">
            {player.nationality && <span>{player.nationality}</span>}
            {age && <span>{age} y.o.</span>}
            {player.currentClub && <span>🏟 {player.currentClub}</span>}
            {player.preferredFoot && <span>⚽ {FOOT_LABEL[player.preferredFoot]} foot</span>}
            {player.height && <span>{player.height} cm</span>}
          </div>

          {player.bio && (
            <p className="mt-2 text-sm text-gray-600 line-clamp-2">{player.bio}</p>
          )}
        </div>
      </div>
    </Link>
  )
}
