import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { createPlayer, updatePlayer, getPlayerById } from '../api/players'
import Spinner from '../components/Spinner'

const POSITIONS = ['GOALKEEPER', 'DEFENDER', 'MIDFIELDER', 'FORWARD']
const FEET = ['LEFT', 'RIGHT', 'BOTH']

const EMPTY = {
  firstName: '', lastName: '', dateOfBirth: '', nationality: '',
  position: '', preferredFoot: '', height: '', weight: '',
  currentClub: '', bio: '', videoUrl: '', photoUrl: '', isAvailable: true,
}

export default function CreateEditPlayerPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const isEdit = Boolean(id)

  const [form, setForm] = useState(EMPTY)
  const [loadingProfile, setLoadingProfile] = useState(isEdit)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [createdToken, setCreatedToken] = useState(null)

  useEffect(() => {
    if (!isEdit) return
    getPlayerById(id)
      .then(({ data }) => {
        setForm({
          firstName:     data.firstName     ?? '',
          lastName:      data.lastName      ?? '',
          dateOfBirth:   data.dateOfBirth   ?? '',
          nationality:   data.nationality   ?? '',
          position:      data.position      ?? '',
          preferredFoot: data.preferredFoot ?? '',
          height:        data.height        ?? '',
          weight:        data.weight        ?? '',
          currentClub:   data.currentClub   ?? '',
          bio:           data.bio           ?? '',
          videoUrl:      data.videoUrl      ?? '',
          photoUrl:      data.photoUrl      ?? '',
          isAvailable:   data.isAvailable   ?? true,
        })
      })
      .catch(() => setError('Failed to load player profile.'))
      .finally(() => setLoadingProfile(false))
  }, [id, isEdit])

  function handleChange(e) {
    const { name, value, type, checked } = e.target
    setForm((f) => ({ ...f, [name]: type === 'checkbox' ? checked : value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setSaving(true)
    setError('')
    try {
      const payload = {
        ...form,
        height:        form.height        ? Number(form.height)        : null,
        weight:        form.weight        ? Number(form.weight)        : null,
        position:      form.position      || null,
        preferredFoot: form.preferredFoot || null,
        dateOfBirth:   form.dateOfBirth   || null,
      }
      if (isEdit) {
        await updatePlayer(id, payload)
        navigate(`/players/${id}`)
      } else {
        const { data } = await createPlayer(payload)
        setCreatedToken(data.publicToken)
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save player.')
    } finally {
      setSaving(false)
    }
  }

  if (loadingProfile) return <div className="flex justify-center py-20"><Spinner /></div>

  // Success state after creating a new player — show the public link
  if (createdToken) {
    const link = `${window.location.origin}/player-profile/${createdToken}`
    return (
      <div className="max-w-lg mx-auto px-4 py-12 text-center">
        <div className="text-5xl mb-4">✅</div>
        <h2 className="text-xl font-bold text-gray-900">Player profile created!</h2>
        <p className="mt-2 text-sm text-gray-500">
          Share this private link with the player so they can view their profile:
        </p>
        <div className="mt-4 p-4 bg-brand-50 border border-brand-200 rounded-xl">
          <p className="text-xs text-brand-600 font-mono break-all">{link}</p>
        </div>
        <div className="mt-4 flex gap-3 justify-center">
          <button
            onClick={() => navigator.clipboard.writeText(link)}
            className="btn-primary text-sm"
          >
            Copy link
          </button>
          <button onClick={() => navigate('/players')} className="btn-secondary text-sm">
            View all players
          </button>
          <button onClick={() => { setCreatedToken(null); setForm(EMPTY) }} className="btn-secondary text-sm">
            Add another
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <div className="flex items-center gap-3 mb-6">
        <button onClick={() => navigate(-1)} className="text-gray-400 hover:text-gray-600 text-lg">←</button>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            {isEdit ? 'Edit Player Profile' : 'Add New Player'}
          </h1>
          {!isEdit && (
            <p className="text-sm text-gray-500 mt-0.5">
              After saving, you'll get a shareable link for the player.
            </p>
          )}
        </div>
      </div>

      <form onSubmit={handleSubmit} className="card space-y-5">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="label">First name *</label>
            <input className="input" name="firstName" value={form.firstName} onChange={handleChange} required />
          </div>
          <div>
            <label className="label">Last name *</label>
            <input className="input" name="lastName" value={form.lastName} onChange={handleChange} required />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="label">Date of birth</label>
            <input className="input" type="date" name="dateOfBirth" value={form.dateOfBirth} onChange={handleChange} />
          </div>
          <div>
            <label className="label">Nationality</label>
            <input className="input" name="nationality" placeholder="e.g. Brazilian" value={form.nationality} onChange={handleChange} />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="label">Position</label>
            <select className="input" name="position" value={form.position} onChange={handleChange}>
              <option value="">Select…</option>
              {POSITIONS.map((p) => <option key={p} value={p}>{p}</option>)}
            </select>
          </div>
          <div>
            <label className="label">Preferred foot</label>
            <select className="input" name="preferredFoot" value={form.preferredFoot} onChange={handleChange}>
              <option value="">Select…</option>
              {FEET.map((f) => <option key={f} value={f}>{f}</option>)}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="label">Height (cm)</label>
            <input className="input" type="number" name="height" min={140} max={220} value={form.height} onChange={handleChange} />
          </div>
          <div>
            <label className="label">Weight (kg)</label>
            <input className="input" type="number" name="weight" min={40} max={150} value={form.weight} onChange={handleChange} />
          </div>
        </div>

        <div>
          <label className="label">Current club</label>
          <input className="input" name="currentClub" placeholder="e.g. FC Barcelona B" value={form.currentClub} onChange={handleChange} />
        </div>

        <div>
          <label className="label">Bio / Scouting notes</label>
          <textarea
            className="input resize-none"
            name="bio"
            rows={4}
            maxLength={1000}
            placeholder="Position description, strengths, potential…"
            value={form.bio}
            onChange={handleChange}
          />
          <p className="mt-1 text-xs text-gray-400 text-right">{form.bio.length}/1000</p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="label">Photo URL</label>
            <input className="input" name="photoUrl" placeholder="https://…" value={form.photoUrl} onChange={handleChange} />
          </div>
          <div>
            <label className="label">Video URL</label>
            <input className="input" name="videoUrl" placeholder="https://youtube.com/…" value={form.videoUrl} onChange={handleChange} />
          </div>
        </div>

        <label className="flex items-center gap-3 cursor-pointer">
          <input type="checkbox" name="isAvailable" checked={form.isAvailable} onChange={handleChange} className="w-4 h-4 text-brand-600 rounded" />
          <span className="text-sm font-medium text-gray-700">Player is available / open to offers</span>
        </label>

        {error && (
          <div className="rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">{error}</div>
        )}

        <button type="submit" className="btn-primary w-full" disabled={saving}>
          {saving ? 'Saving…' : isEdit ? 'Save changes' : 'Create player profile'}
        </button>
      </form>
    </div>
  )
}
