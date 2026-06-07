import { useState, useEffect } from 'react'
import { getMyProfile, updateMyProfile } from '../api/players'
import Spinner from '../components/Spinner'

const POSITIONS = ['GOALKEEPER', 'DEFENDER', 'MIDFIELDER', 'FORWARD']
const FEET = ['LEFT', 'RIGHT', 'BOTH']

const EMPTY = {
  firstName: '', lastName: '', dateOfBirth: '', nationality: '',
  position: '', preferredFoot: '', height: '', weight: '',
  currentClub: '', bio: '', videoUrl: '', photoUrl: '', isAvailable: true,
}

export default function MyProfilePage() {
  const [form, setForm] = useState(EMPTY)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    getMyProfile()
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
      .catch((err) => {
        // 404 means no profile yet — start with empty form
        if (err.response?.status !== 404) setError('Failed to load profile.')
      })
      .finally(() => setLoading(false))
  }, [])

  function handleChange(e) {
    const { name, value, type, checked } = e.target
    setForm((f) => ({ ...f, [name]: type === 'checkbox' ? checked : value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setSaving(true)
    setError('')
    setSuccess(false)
    try {
      const payload = {
        ...form,
        height:        form.height   ? Number(form.height)   : null,
        weight:        form.weight   ? Number(form.weight)   : null,
        position:      form.position      || null,
        preferredFoot: form.preferredFoot || null,
        dateOfBirth:   form.dateOfBirth   || null,
      }
      await updateMyProfile(payload)
      setSuccess(true)
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save profile.')
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <div className="flex justify-center py-20"><Spinner /></div>

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-2">My Profile</h1>
      <p className="text-sm text-gray-500 mb-6">
        Fill in your player profile so scouts and clubs can find you.
      </p>

      <form onSubmit={handleSubmit} className="card space-y-5">
        {/* Name */}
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

        {/* DOB + Nationality */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="label">Date of birth</label>
            <input className="input" type="date" name="dateOfBirth" value={form.dateOfBirth} onChange={handleChange} />
          </div>
          <div>
            <label className="label">Nationality</label>
            <input className="input" name="nationality" placeholder="e.g. Spanish" value={form.nationality} onChange={handleChange} />
          </div>
        </div>

        {/* Position + Foot */}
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

        {/* Height + Weight */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="label">Height (cm)</label>
            <input className="input" type="number" name="height" placeholder="180" min={140} max={220} value={form.height} onChange={handleChange} />
          </div>
          <div>
            <label className="label">Weight (kg)</label>
            <input className="input" type="number" name="weight" placeholder="75" min={40} max={150} value={form.weight} onChange={handleChange} />
          </div>
        </div>

        {/* Current club */}
        <div>
          <label className="label">Current club</label>
          <input className="input" name="currentClub" placeholder="e.g. FC Barcelona" value={form.currentClub} onChange={handleChange} />
        </div>

        {/* Bio */}
        <div>
          <label className="label">Bio</label>
          <textarea
            className="input resize-none"
            name="bio"
            rows={4}
            placeholder="Tell scouts about yourself, your style of play, achievements…"
            maxLength={1000}
            value={form.bio}
            onChange={handleChange}
          />
          <p className="mt-1 text-xs text-gray-400 text-right">{form.bio.length}/1000</p>
        </div>

        {/* Photo + Video */}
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

        {/* Available toggle */}
        <label className="flex items-center gap-3 cursor-pointer">
          <input
            type="checkbox"
            name="isAvailable"
            checked={form.isAvailable}
            onChange={handleChange}
            className="w-4 h-4 text-brand-600 rounded"
          />
          <span className="text-sm font-medium text-gray-700">
            I'm open to offers / available for transfer
          </span>
        </label>

        {error && (
          <div className="rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        {success && (
          <div className="rounded-lg bg-brand-50 border border-brand-200 px-4 py-3 text-sm text-brand-800">
            Profile saved successfully!
          </div>
        )}

        <button type="submit" className="btn-primary w-full" disabled={saving}>
          {saving ? 'Saving…' : 'Save profile'}
        </button>
      </form>
    </div>
  )
}
