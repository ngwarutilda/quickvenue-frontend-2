import { Search, ListChecks, DoorOpen } from 'lucide-react'
export default function About() {
  const steps = [
    { icon: Search, title: 'Search', desc: 'Choose your day, time and required capacity.' },
    { icon: ListChecks, title: 'View Results', desc: 'Browse available rooms with live status.' },
    { icon: DoorOpen, title: 'Pick a Room', desc: 'Claim a room to reserve it for your session.' },
  ]
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-8">
      <div className="text-center">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-primary">About QuickVenue</h1>
        <p className="mt-3 text-gray-600">QuickVenue is a Smart Venue Finder built for the University of Buea. It helps students, lecturers and admins quickly discover available classrooms based on day, time and capacity.</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {steps.map((s,i) => (
          <div key={i} className="card text-center">
            <div className="w-12 h-12 rounded-xl bg-accent/15 text-accent grid place-items-center mx-auto"><s.icon/></div>
            <h3 className="mt-3 font-semibold">{i+1}. {s.title}</h3>
            <p className="text-sm text-gray-500 mt-1">{s.desc}</p>
          </div>
        ))}
      </div>
      <div className="card text-center text-sm text-gray-500">Built for the University of Buea community.</div>
    </div>
  )
}
