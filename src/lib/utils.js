import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'
export function cn(...inputs) { return twMerge(clsx(inputs)) }
export function getToken() { return typeof window !== 'undefined' ? localStorage.getItem('token') : null }
export function getUser() {
  try { return JSON.parse(localStorage.getItem('user') || 'null') } catch { return null }
}
export function clearAuth() { localStorage.removeItem('token'); localStorage.removeItem('user') }
