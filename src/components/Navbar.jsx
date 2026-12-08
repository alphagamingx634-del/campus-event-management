
import { useEffect, useState } from 'react'
import {
  CalendarDays,
  Menu,
  X
} from 'lucide-react'
import { Link, useLocation, useNavigate } from 'react-router-dom'

function Navbar() {
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    setIsAdminLoggedIn(
      localStorage.getItem('adminLoggedIn') === 'true'
    )
    setIsMenuOpen(false)
  }, [location.pathname])

  const handleLogout = () => {
    localStorage.removeItem('adminLoggedIn')
    setIsAdminLoggedIn(false)
    setIsMenuOpen(false)
    navigate('/')
  }

  const navLinkClass =
    "block text-gray-600 hover:text-indigo-600 font-semibold py-2 md:py-0"

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 md:py-4">

        <div className="flex items-center justify-between gap-3">

          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2 shrink-0"
            onClick={() => setIsMenuOpen(false)}
          >
            <div className="bg-indigo-600 text-white p-2 rounded-lg">
              <CalendarDays size={23} />
            </div>

            <span className="text-lg sm:text-xl font-bold text-gray-900">
              CampusEvents
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-5 lg:gap-8">
            <Link to="/" className={navLinkClass}>
              Home
            </Link>

            <Link to="/events" className={navLinkClass}>
              Events
            </Link>

            <Link to="/my-registrations" className={navLinkClass}>
              My Registrations
            </Link>

            <a href="/#about" className={navLinkClass}>
              About
            </a>
          </div>

          {/* Desktop Admin Buttons */}
          <div className="hidden md:flex items-center gap-3 shrink-0">
            {isAdminLoggedIn ? (
              <>
                <Link
                  to="/admin"
                  className="text-indigo-600 font-semibold hover:text-indigo-800"
                >
                  Admin Dashboard
                </Link>

                <button
                  onClick={handleLogout}
                  className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg font-semibold transition"
                >
                  Logout
                </button>
              </>
            ) : (
              <Link
                to="/admin-login"
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 lg:px-5 py-2 rounded-lg font-semibold transition"
              >
                Admin Login
              </Link>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-lg text-gray-700 hover:bg-gray-100"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X size={25} /> : <Menu size={25} />}
          </button>

        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pt-4 border-t border-gray-200">

            <div className="flex flex-col gap-2">
              <Link
                to="/"
                className={navLinkClass}
                onClick={() => setIsMenuOpen(false)}
              >
                Home
              </Link>

              <Link
                to="/events"
                className={navLinkClass}
                onClick={() => setIsMenuOpen(false)}
              >
                Events
              </Link>

              <Link
                to="/my-registrations"
                className={navLinkClass}
                onClick={() => setIsMenuOpen(false)}
              >
                My Registrations
              </Link>

              <a
                href="/#about"
                className={navLinkClass}
                onClick={() => setIsMenuOpen(false)}
              >
                About
              </a>

              <div className="border-t border-gray-200 my-2 pt-3">
                {isAdminLoggedIn ? (
                  <div className="flex flex-col gap-3">
                    <Link
                      to="/admin"
                      className="text-indigo-600 font-semibold py-2"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      Admin Dashboard
                    </Link>

                    <button
                      onClick={handleLogout}
                      className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg font-semibold w-full"
                    >
                      Logout
                    </button>
                  </div>
                ) : (
                  <Link
                    to="/admin-login"
                    className="block bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg font-semibold text-center"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Admin Login
                  </Link>
                )}
              </div>
            </div>

          </div>
        )}

      </div>
    </nav>
  )
}

export default Navbar
