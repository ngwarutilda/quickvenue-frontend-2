import { Link } from 'react-router-dom'
import { Star, Users, Building2, Layers } from 'lucide-react'
import ClaimButton from './ClaimButton'

export default function RoomCard({ room, bestMatch, claim, onClaimChange, day, time }) {
  const occupied = !room.available || !!claim
  return (
    <div className={`card relative hover:shadow-md transition-shadow ${bestMatch ? 'ring-2 ring-accent' : ''}`}>
      {bestMatch && (
        <div className="absolute -top-3 left-4 badge bg-accent text-white shadow"><Star size={12} className="mr-1"/> Best Match</div>
      )}
      <div className="flex justify-between items-start gap-2">
        <div>
          <h3 className="font-semibold text-textdark">{room.name}</h3>
          <p className="text-sm text-gray-500 flex items-center gap-1 mt-0.5"><Building2 size={12}/>{room.building} · <Layers size={12}/>Floor {room.floor ?? '—'}</p>
        </div>
        <span className={`badge ${occupied ? 'bg-danger/10 text-danger' : 'bg-accent/10 text-accent'}`}>
          {occupied ? 'Occupied' : 'Available'}
        </span>
      </div>
      <div className="flex items-center gap-3 mt-3 text-sm text-gray-600">
        <span className="flex items-center gap-1"><Users size={14}/> {room.capacity} seats</span>
      </div>
      {claim && (
        <div className="mt-3 text-xs bg-danger/10 text-danger rounded-xl px-3 py-2">
          Claimed by {claim.userName || claim.user?.name || 'someone'} — expires {claim.expiresAt ? new Date(claim.expiresAt).toLocaleTimeString() : 'soon'}
        </div>
      )}
      <div className="mt-4 flex items-center justify-between gap-2">
        <Link to={`/rooms/${room._id || room.id}`} className="text-sm text-primary font-medium hover:underline">View details</Link>
        <ClaimButton room={room} claim={claim} day={day} time={time} onChange={onClaimChange} />
      </div>
    </div>
  )
}
