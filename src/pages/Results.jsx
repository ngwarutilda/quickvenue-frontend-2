import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import SearchBar from '../components/SearchBar'
import RoomCard from '../components/RoomCard'
import Skeleton from '../components/Skeleton'
import { getAvailable } from '../api/classrooms'
import { listClaims } from '../api/claims'

export default function Results() {
  const [params, setParams] = useSearchParams()
  const day = params.get('day') || 'Monday'
  const time = params.get('time') || '08:00'
  const capacity = Number(params.get('capacity') || 30)

  const [rooms, setRooms] = useState([])
  const [claims, setClaims] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [building, setBuilding] = useState('')
  const [capRange, setCapRange] = useState(0)
  const [availableOnly, setAvailableOnly] = useState(false)

  const load = async () => {
    setLoading(true); setError('')
    try {
      const [r, c] = await Promise.all([
        getAvailable({ day, time, capacity }),
        listClaims().catch(() => ({ data: [] })),
      ])
      setRooms(r.data || [])
      setClaims(c.data || [])
    } catch (e) { setError(e.message) } finally { setLoading(false) }
  }

  useEffect(() => { load() /* eslint-disable-next-line */ }, [day, time, capacity])

  const buildings = useMemo(() => Array.from(new Set(rooms.map(r => r.building))).filter(Boolean), [rooms])
  const filtered = useMemo(() => rooms.filter(r => {
    if (building && r.building !== building) return false
    if (capRange && r.capacity < capRange) return false
    if (availableOnly && !r.available) return false
    return true
  }), [rooms, building, capRange, availableOnly])

  const claimFor = (roomId) => claims.find(c => (c.classroomId === roomId) || (c.classroom?._id === roomId))

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <SearchBar
        initial={{ day, time, capacity }}
        loading={loading}
        onSearch={(q) => setParams(new URLSearchParams(q))}
      />
      <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-6">
        <aside className="card h-fit space-y-4">
          <h3 className="font-semibold">Filters</h3>
          <div>
            <label className="label">Building</label>
            <select className="input" value={building} onChange={e=>setBuilding(e.target.value)}>
              <option value="">All</option>
              {buildings.map(b => <option key={b} value={b}>{b}</option>)}
            </select>
          </div>
          <div>
            <label className="label">Min capacity: {capRange}</label>
            <input type="range" min="0" max="300" step="10" value={capRange} onChange={e=>setCapRange(Number(e.target.value))} className="w-full"/>
          </div>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={availableOnly} onChange={e=>setAvailableOnly(e.target.checked)}/>
            Available only
          </label>
        </aside>
        <div>
          {error && <div className="card text-danger mb-4">{error}</div>}
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
              {Array.from({length: 6}).map((_,i) => <Skeleton key={i} className="h-44"/>)}
            </div>
          ) : filtered.length === 0 ? (
            <div className="card text-center text-gray-500 py-12">No rooms match your search.</div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 pt-3">
              {filtered.map((room, i) => (
                <RoomCard
                  key={room._id || room.id}
                  room={room}
                  bestMatch={i === 0}
                  claim={claimFor(room._id || room.id)}
                  day={day}
                  time={time}
                  onClaimChange={load}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
