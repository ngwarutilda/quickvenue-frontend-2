export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100 mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 text-sm text-gray-500 flex flex-col sm:flex-row justify-between gap-2">
        <div>© {new Date().getFullYear()} QuickVenue — University of Buea</div>
        <div>Find a free classroom in seconds.</div>
      </div>
    </footer>
  )
}
