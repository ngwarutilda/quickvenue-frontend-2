import { Link } from 'react-router-dom'
export default function NotFound() {
  return (
    <div className="max-w-md mx-auto px-4 py-24 text-center">
      <h1 className="text-6xl font-extrabold text-primary">404</h1>
      <p className="mt-2 text-gray-500">Page not found.</p>
      <Link to="/" className="btn-primary mt-6 inline-flex">Go Home</Link>
    </div>
  )
}
