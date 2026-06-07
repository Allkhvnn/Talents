import { useState, useEffect, useCallback } from 'react'
import { Link } from 'react-router-dom'
import { getPlayers } from '../api/players'
import { useAuth } from '../context/AuthContext'
import PlayerCard from '../components/PlayerCard'
import Spinner from '../components/Spinner'

const POSITIONS = ['GOALKEEPER', 'DEFENDER', 'MIDFIELDER', 'FORWARD']

export default function PlayersPage() {
  const { user } = useAuth()
  const canManage = user && ['SCOUT', 'CLUB', 'ADMIN'].includes(user.role)
  const [players, setPlayers] = useState([])
  const [total, setTotal] = useState(0)
  const [page, setPage] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [filters, setFilters] = useState({
    position: '',
    nationality: '',
    minAge: '',
    maxAge: '',
    isAvailable: '',
  })
  const [applied, setApplied] = useState({})

  const fetchPlayers = useCallback(async (params, pageNum) => {
    setLoading(true)
    setError('')
    try {
      const clean = Object.fromEntries(
        Object.entries(params).filter(([, v]) => v !== '' && v !== null)
      )
      const { data } = await getPlayers({ ...clean, page: pageNum, size: 12 })
      setPlayers(data.content)
      setTotal(data.totalElements)
    } catch {
      setError('Failed to load players.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchPlayers(applied, page)
  }, [applied, page, fetchPlayers])

  function handleFilter(e) {
    setFilters((f) => ({ ...f, [e.target.name]: e.target.value }))
  }

  function applyFilters(e) {
    e.preventDefault()
    setPage(0)
    setApplied({ ...filters })
  }

  function resetFilters() {
    const empty = { position: '', nationality: '', minAge: '', maxAge: '', isAvailable: '' }
    setFilters(empty)
    setApplied({})
    setPage(0)
  }

  const totalPages = Math.ceil(total / 12)

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Find Players</h1>
        {canManage && (
          <Link to="/players/new" className="btn-primary text-sm">
            + Add Player
          </Link>
        )}
      </div>

      {/* Filters */}
      <form onSubmit={applyFilters} className="card mb-6">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          <div>
            <label className="label">Position</label>
            <select name="position" value={filters.position} onChange={handleFilter} className="input">
              <option value="">All</option>
              {POSITIONS.map((p) => <option key={p} value={p}>{p}</option>)}
            </select>
          </div>

          <div>
            <label className="label">Nationality</label>
            <input
              className="input"
              name="nationality"
              placeholder="e.g. Spanish"
              value={filters.nationality}
              onChange={handleFilter}
            />
          </div>

          <div>
            <label className="label">Min age</label>
            <input
              className="input"
              type="number"
              name="minAge"
              placeholder="16"
              min={14}
              max={50}
              value={filters.minAge}
              onChange={handleFilter}
            />
          </div>

          <div>
            <label className="label">Max age</label>
            <input
              className="input"
              type="number"
              name="maxAge"
              placeholder="40"
              min={14}
              max={50}
              value={filters.maxAge}
              onChange={handleFilter}
            />
          </div>

          <div>
            <label className="label">Available</label>
            <select name="isAvailable" value={filters.isAvailable} onChange={handleFilter} className="input">
              <option value="">All</option>
              <option value="true">Yes</option>
              <option value="false">No</option>
            </select>
          </div>
        </div>

        <div className="mt-4 flex gap-2">
          <button type="submit" className="btn-primary">Search</button>
          <button type="button" onClick={resetFilters} className="btn-secondary">Reset</button>
        </div>
      </form>

      {/* Results */}
      {loading ? (
        <div className="flex justify-center py-20"><Spinner /></div>
      ) : error ? (
        <div className="text-center py-20 text-red-600">{error}</div>
      ) : players.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-5xl mb-4">🔍</p>
          <p className="text-gray-500">No players found matching your filters.</p>
          <button onClick={resetFilters} className="mt-4 btn-secondary">Clear filters</button>
        </div>
      ) : (
        <>
          <p className="text-sm text-gray-500 mb-4">{total} player{total !== 1 ? 's' : ''} found</p>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {players.map((p) => <PlayerCard key={p.id} player={p} />)}
          </div>

          {totalPages > 1 && (
            <div className="mt-8 flex items-center justify-center gap-2">
              <button
                onClick={() => setPage((p) => p - 1)}
                disabled={page === 0}
                className="btn-secondary px-3 py-1.5 text-xs"
              >
                ← Previous
              </button>
              <span className="text-sm text-gray-500">
                Page {page + 1} of {totalPages}
              </span>
              <button
                onClick={() => setPage((p) => p + 1)}
                disabled={page >= totalPages - 1}
                className="btn-secondary px-3 py-1.5 text-xs"
              >
                Next →
              </button>
            </div>
          )}
        </>
      )}
    </div>
  )
}
