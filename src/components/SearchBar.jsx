import { useState } from 'react'
import { Search } from 'lucide-react'

const DAYS = ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday']

export default function SearchBar({ onSearch, initial = {}, loading }) {
  const [day, setDay] = useState(initial.day || 'Monday')
  const [time, setTime] = useState(initial.time || '08:00')
  const [capacity, setCapacity] = useState(initial.capacity || 30)

  const submit = (e) => { e.preventDefault(); onSearch({ day, time, capacity }) }

  return (
    <form onSubmit={submit} className="card grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
      <div>
        <label className="label">Day</label>
        <select className="input" value={day} onChange={e => setDay(e.target.value)}>
          {DAYS.map(d => <option key={d} value={d}>{d}</option>)}
        </select>
      </div>
      <div>
        <label className="label">Time</label>
        <input type="time" className="input" value={time} onChange={e => setTime(e.target.value)} />
      </div>
      <div>
        <label className="label">Min Capacity</label>
        <input type="number" min="1" className="input" value={capacity} onChange={e => setCapacity(Number(e.target.value))} />
      </div>
      <button type="submit" disabled={loading} className="btn-primary h-[42px]">
        {loading ? <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin"/> : <Search size={16} />}
        Find Room
      </button>
    </form>
  )
}
