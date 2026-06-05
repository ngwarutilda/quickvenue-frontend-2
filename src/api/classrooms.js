import { api } from './client'
export const getAvailable = ({ day, time, capacity }) => {
  const params = new URLSearchParams()
  if (day) params.set('day', day)
  if (time) params.set('time', time)
  if (capacity) params.set('capacity', capacity)
  return api.get(`/api/classrooms/available?${params.toString()}`, { auth: true })
}
export const getAll = () => api.get('/api/classrooms', { auth: true })
export const getOne = (id) => api.get(`/api/classrooms/${id}`, { auth: true })
