import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, Building2, Layers, Users } from 'lucide-react'
import { getOne } from '../api/classrooms'
import ScheduleTable from '../components/ScheduleTable'
import Skeleton from '../components/Skeleton'

export default function RoomDetail() {
  const { id } = useParams()
  const [room, setRoom] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    getOne(id)
      .then(res => {
        const roomData = res.data?.room || res.data
        const schedule = res.data?.schedule || []
        setRoom({ ...roomData, schedule })
      })
      .catch(e => setError(e.message))
      .finally(() => setLoading(false))
  }, [id])

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-4">
      <Link to="/results" className="inline-flex items-center gap-1 text-sm text-primary hover:underline">
        <ArrowLeft size={14}/> Back to results
      </Link>
      {loading ? (
        <Skeleton className="h-40"/>
      ) : error ? (
        <div className="card text-danger">{error}</div>
      ) : room && (
        <>
          <div className="card">
            <h1 className="text-2xl font-bold">{room.name}</h1>
            <div className="text-sm text-gray-500 mt-1 flex flex-wrap gap-x-4 gap-y-1">
              <span className="flex items-center gap-1"><Building2 size={14}/>{room.building}</span>
              <span className="flex items-center gap-1"><Layers size={14}/>Floor {room.floor ?? '—'}</span>
              <span className="flex items-center gap-1"><Users size={14}/>{room.capacity} seats</span>
            </div>
            {room.facilities && Object.keys(room.facilities).length > 0 && (
              <div className="mt-3 flex flex-wrap gap-2">
                {room.facilities.hasChalkboard && <span className="badge bg-primary/10 text-primary">Chalkboard</span>}
                {room.facilities.hasWhiteboard && <span className="badge bg-primary/10 text-primary">Whiteboard</span>}
                {room.facilities.hasProjector && <span className="badge bg-primary/10 text-primary">Projector</span>}
                {room.facilities.hasAC && <span className="badge bg-primary/10 text-primary">AC</span>}
                {room.facilities.hasComputers && <span className="badge bg-primary/10 text-primary">Computers</span>}
                {room.facilities.hasLight && <span className="badge bg-primary/10 text-primary">Lighting</span>}
              </div>
            )}
          </div>
          <div className="card">
            <h2 className="font-semibold mb-3">Weekly Schedule</h2>
            <ScheduleTable schedule={room.schedule || []} />
          </div>
        </>
      )}
    </div>
  )
}