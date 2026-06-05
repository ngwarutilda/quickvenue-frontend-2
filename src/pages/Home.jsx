import { useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import SearchBar from '../components/SearchBar'
import { getAll } from '../api/classrooms'
import { Building2, DoorOpen, Layers } from 'lucide-react'

export default function Home() {
  const navigate = useNavigate()
  const [stats, setStats] = useState({ total: '—', available: '—', departments: '—' })

  useEffect(() => {
    getAll().then(res => {
      const rooms = res.data || []
      const departments = new Set(rooms.map(r => r.building)).size
      const available = rooms.filter(r => r.available).length
      setStats({ total: rooms.length, available, departments })
    }).catch(() => {})
  }, [])

  const onSearch = (q) => {
    const params = new URLSearchParams(q)
    navigate(`/results?${params.toString()}`)
  }

  return (
    <div>
      <section className="bg-gradient-to-br from-primary to-[#264a82] text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-16 sm:py-24 text-center">
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">Find a Free Classroom in Seconds</h1>
          <p className="mt-3 text-white/80 max-w-xl mx-auto">QuickVenue helps students and lecturers at the University of Buea locate available rooms instantly.</p>
        </div>
      </section>
      <section className="max-w-5xl mx-auto px-4 sm:px-6 -mt-12 relative z-10">
        <SearchBar onSearch={onSearch} />
      </section>
      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Stat icon={<Building2/>} label="Total Rooms" value={stats.total} />
        <Stat icon={<DoorOpen/>} label="Available Now" value={stats.available} />
        <Stat icon={<Layers/>} label="Departments" value={stats.departments} />
      </section>
    </div>
  )
}

function Stat({ icon, label, value }) {
  return (
    <div className="card flex items-center gap-4">
      <div className="w-12 h-12 grid place-items-center rounded-xl bg-primary/10 text-primary">{icon}</div>
      <div>
        <div className="text-2xl font-bold text-textdark">{value}</div>
        <div className="text-sm text-gray-500">{label}</div>
      </div>
    </div>
  )
}
