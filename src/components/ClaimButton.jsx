import { useState } from 'react'
import { createClaim, cancelClaim } from '../api/claims'
import { getUser } from '../lib/utils'

export default function ClaimButton({ room, claim, day, time, onChange }) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const user = getUser()
  const isMine = claim && (claim.userId === user?.id || claim.user?._id === user?.id || claim.userName === user?.name)
  const roomId = room._id || room.id

  const onClaim = async () => {
    setLoading(true); setError('')
    try { await createClaim({ classroomId: roomId, day, time }); onChange?.() }
    catch (e) { setError(e.message) } finally { setLoading(false) }
  }
  const onCancel = async () => {
    setLoading(true); setError('')
    try { await cancelClaim(claim._id || claim.id); onChange?.() }
    catch (e) { setError(e.message) } finally { setLoading(false) }
  }

  if (claim && isMine) {
    return <button onClick={onCancel} disabled={loading} className="btn-danger text-xs">{loading ? '...' : 'Cancel Claim'}</button>
  }
  if (claim) return null
  return (
    <div className="flex flex-col items-end gap-1">
      <button onClick={onClaim} disabled={loading || !room.available} className="btn-accent text-xs">
        {loading ? '...' : 'Claim Room'}
      </button>
      {error && <span className="text-[10px] text-danger">{error}</span>}
    </div>
  )
}
