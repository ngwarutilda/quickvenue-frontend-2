function timeToMin(t) {
  if (!t) return 0
  const [h, m] = t.split(':').map(Number)
  return h * 60 + (m || 0)
}


const DAYS = ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday']
const SLOTS = ['07:00','08:00','09:00','10:00','11:00','12:00','13:00','14:00','15:00','16:00','17:00','18:00']
export default function ScheduleTable({ schedule = [] }) {
  const isOccupied = (day, slot) =>
    schedule.some(s => s.day === day && timeToMin(slot) >= timeToMin(s.startTime) && timeToMin(slot) < timeToMin(s.endTime))
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-xs border-collapse">
        <thead>
          <tr>
            <th className="p-2"></th>
            {DAYS.map(d => <th key={d} className="p-2 text-textdark font-semibold">{d.slice(0,3)}</th>)}
          </tr>
        </thead>
        <tbody>
          {SLOTS.map(slot => (
            <tr key={slot}>
              <td className="p-2 font-medium text-gray-500">{slot}</td>
              {DAYS.map(d => {
                const occ = isOccupied(d, slot)
                return <td key={d} className={`p-2 border border-white text-center ${occ ? 'bg-danger/20 text-danger' : 'bg-accent/15 text-accent'}`}>{occ ? '×' : '✓'}</td>
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
