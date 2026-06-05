import { useEffect, useState } from 'react'
import { Calendar, DoorOpen, BarChart3 } from 'lucide-react'
import AdminTable from '../components/AdminTable'
import { getAll } from '../api/classrooms'
import { api } from '../api/client'

export default function Admin() {
  const [tab, setTab] = useState('overview')
  const [rooms, setRooms] = useState([])
  const [timetable, setTimetable] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([
      getAll().catch(() => ({ data: [] })),
      api.get('/api/timetable', { auth: true }).catch(() => ({ data: [] })),
    ]).then(([r, t]) => {
      setRooms(r.data || []); setTimetable(t.data || [])
    }).finally(() => setLoading(false))
  }, [])

  const tabs = [
    { id: 'overview', label: 'Overview', icon: BarChart3 },
    { id: 'timetable', label: 'Timetable', icon: Calendar },
    { id: 'rooms', label: 'Rooms', icon: DoorOpen },
  ]

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 grid grid-cols-1 md:grid-cols-[220px_1fr] gap-6">
      <aside className="card h-fit">
        <h3 className="font-semibold mb-3">Admin</h3>
        <nav className="flex md:flex-col gap-1">
          {tabs.map(t => (
            <button key={t.id} onClick={() => setTab(t.id)}
              className={`flex items-center gap-2 px-3 py-2 rounded-xl text-sm text-left ${tab === t.id ? 'bg-primary text-white' : 'hover:bg-gray-100'}`}>
              <t.icon size={16}/> {t.label}
            </button>
          ))}
        </nav>
      </aside>
      <div className="space-y-4">
        {tab === 'overview' && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <OverviewCard label="Total Rooms" value={loading ? '—' : rooms.length}/>
            <OverviewCard label="Available" value={loading ? '—' : rooms.filter(r=>r.available).length}/>
            <OverviewCard label="Timetable Entries" value={loading ? '—' : timetable.length}/>
          </div>
        )}
        {tab === 'timetable' && (
          <>
            <div className="flex justify-between items-center">
              <h2 className="font-semibold">Timetable</h2>
              <button className="btn-primary text-sm">+ Add Entry</button>
            </div>
            <AdminTable
              columns={[
                { key: 'day', label: 'Day' },
                { key: 'time', label: 'Time' },
                { key: 'course', label: 'Course' },
                { key: 'room', label: 'Room', render: r => r.classroom?.name || r.room || '—' },
              ]}
              rows={timetable}
              onEdit={() => {}} onDelete={() => {}}
            />
          </>
        )}
        {tab === 'rooms' && (
          <>
            <h2 className="font-semibold">Rooms</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {rooms.map(r => (
                <div key={r._id || r.id} className="card">
                  <div className="font-semibold">{r.name}</div>
                  <div className="text-sm text-gray-500">{r.building} · Floor {r.floor ?? '—'} · {r.capacity} seats</div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  )
}

function OverviewCard({ label, value }) {
  return (
    <div className="card">
      <div className="text-sm text-gray-500">{label}</div>
      <div className="text-3xl font-bold text-primary mt-1">{value}</div>
    </div>
  )
}
