
import { Link } from 'react-router-dom'
import { CalendarDays } from 'lucide-react'

function Footer() {
  return (
    <footer className="bg-gray-900 text-white mt-12 sm:mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10">

        <div className="flex flex-col items-center text-center gap-4">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="bg-indigo-600 p-2 rounded-lg">
              <CalendarDays size={22} />
            </div>

            <h2 className="text-xl sm:text-2xl font-bold">
              CampusEvents
            </h2>
          </Link>

          {/* Description */}
          <p className="text-gray-400 text-sm sm:text-base max-w-md leading-relaxed">
            Discover events. Connect with students. Create memories.
          </p>

          {/* Footer Links */}
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm mt-2">
            <Link
              to="/"
              className="text-gray-400 hover:text-white transition"
            >
              Home
            </Link>

            <Link
              to="/events"
              className="text-gray-400 hover:text-white transition"
            >
              Events
            </Link>

            <Link
              to="/my-registrations"
              className="text-gray-400 hover:text-white transition"
            >
              My Registrations
            </Link>
          </div>

          {/* Copyright */}
          <div className="border-t border-gray-700 w-full mt-4 pt-5">
            <p className="text-gray-500 text-xs sm:text-sm">
              © 2026 CampusEvents. All rights reserved.
            </p>
          </div>

        </div>

      </div>
    </footer>
  )
}

export default Footer
