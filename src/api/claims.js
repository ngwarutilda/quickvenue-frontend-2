import { api } from './client'
export const listClaims = () => api.get('/api/claims', { auth: true })
export const createClaim = (payload) => api.post('/api/claims', payload, { auth: true })
export const cancelClaim = (id) => api.del(`/api/claims/${id}`, { auth: true })
