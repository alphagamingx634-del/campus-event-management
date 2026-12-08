
import { useState } from 'react'
import { Link } from 'react-router-dom'

import {
  CalendarDays,
  MapPin,
  Trash2,
  ClipboardList,
  User,
  Mail,
  Phone,
  GraduationCap,
  CheckCircle
} from 'lucide-react'

import { getEvents } from '../data/eventStorage'

function MyRegistrations() {

  const [registrations, setRegistrations] = useState(() => {
    try {
      const saved = JSON.parse(
        localStorage.getItem('registrations') || '[]'
      )

      return Array.isArray(saved) ? saved : []

    } catch {
      return []
    }
  })

  const events = getEvents()

  // Cancel registration
  const handleCancel = (id) => {

    const confirmCancel = window.confirm(
      'Are you sure you want to cancel this registration?'
    )

    if (!confirmCancel) return

    const updatedRegistrations = registrations.filter(
      (registration) =>
        String(registration.id) !== String(id)
    )

    localStorage.setItem(
      'registrations',
      JSON.stringify(updatedRegistrations)
    )

    setRegistrations(updatedRegistrations)
  }

  // Format registration date
  const formatDate = (date) => {

    if (!date) return 'Not available'

    const parsedDate = new Date(date)

    if (Number.isNaN(parsedDate.getTime())) {
      return 'Not available'
    }

    return parsedDate.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    })
  }

  return (
    <div className="min-h-screen bg-gray-50 w-full overflow-hidden">

      {/* Page Header */}
      <section className="bg-indigo-700 text-white py-10 sm:py-14">

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <p className="text-indigo-200 font-semibold text-sm sm:text-base">
            STUDENT DASHBOARD
          </p>

          <h1 className="text-3xl sm:text-4xl font-bold mt-3">
            My Registrations
          </h1>

          <p className="text-indigo-100 mt-3 text-sm sm:text-base">
            View and manage your registered campus events.
          </p>

        </div>

      </section>

      {/* Registration List */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">

        {/* Dashboard Summary */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">

          <div>

            <h2 className="text-xl sm:text-2xl font-bold text-gray-900">
              Registered Events
            </h2>

            <p className="text-gray-500 mt-2 text-sm sm:text-base">
              You have registered for {registrations.length} event(s).
            </p>

          </div>

          <div className="bg-indigo-100 text-indigo-700 px-5 py-3 rounded-lg font-semibold text-sm sm:text-base">
            Total: {registrations.length}
          </div>

        </div>

        {/* Empty State */}
        {registrations.length === 0 ? (

          <div className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-10 md:p-12 text-center">

            <ClipboardList
              size={60}
              className="mx-auto text-gray-400"
            />

            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mt-5">
              No Registrations Yet
            </h2>

            <p className="text-gray-500 mt-3 text-sm sm:text-base">
              You haven't registered for any campus events.
            </p>

            <Link
              to="/events"
              className="inline-block mt-6 bg-indigo-600 hover:bg-indigo-700 text-white px-6 sm:px-7 py-3 rounded-lg font-semibold"
            >
              Explore Events
            </Link>

          </div>

        ) : (

          /* Registration Cards */
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-7">

            {registrations.map((registration) => {

              const matchingEvent = events.find(
                (event) =>
                  String(event.id) === String(registration.eventId)
              )

              const eventImage =
                matchingEvent?.image || matchingEvent?.imageUrl

              return (

                <div
                  key={registration.id}
                  className="bg-white border border-gray-200 rounded-xl sm:rounded-2xl overflow-hidden hover:shadow-lg transition"
                >

                  {/* Event Image */}
                  {eventImage ? (

                    <img
                      src={eventImage}
                      alt={registration.eventName}
                      className="w-full h-44 sm:h-52 object-cover"
                    />

                  ) : (

                    <div className="w-full h-44 sm:h-52 bg-indigo-100 flex items-center justify-center">

                      <CalendarDays
                        size={55}
                        className="text-indigo-500"
                      />

                    </div>

                  )}

                  <div className="p-4 sm:p-6">

                    {/* Event Header */}
                    <div className="flex flex-col sm:flex-row justify-between items-start gap-3">

                      <div className="min-w-0 w-full">

                        <span className="inline-block bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-xs font-bold">
                          {registration.category || 'General'}
                        </span>

                        <h3 className="text-lg sm:text-xl font-bold text-gray-900 mt-4 break-words">
                          {registration.eventName}
                        </h3>

                      </div>

                      <span className="bg-green-100 text-green-700 px-3 py-2 rounded-lg text-xs font-bold whitespace-nowrap">
                        Registered
                      </span>

                    </div>

                    {/* Event Information */}
                    <div className="mt-6 space-y-4 text-gray-600 text-sm">

                      <p className="flex items-start gap-3 break-words">
                        <CalendarDays size={19} className="text-indigo-600 shrink-0" />
                        {registration.date || 'Date not available'}
                      </p>

                      <p className="flex items-start gap-3 break-words">
                        <MapPin size={19} className="text-indigo-600 shrink-0" />
                        {registration.location || 'Location not available'}
                      </p>

                    </div>

                    {/* Divider */}
                    <div className="border-t border-gray-200 my-6"></div>

                    {/* Student Information */}
                    <h4 className="font-bold text-gray-900 mb-4">
                      Student Information
                    </h4>

                    <div className="space-y-4 text-gray-600 text-sm">

                      <p className="flex items-start gap-3 break-words">
                        <User size={18} className="text-indigo-600 shrink-0" />
                        {registration.studentName}
                      </p>

                      <p className="flex items-start gap-3 break-all">
                        <Mail size={18} className="text-indigo-600 shrink-0" />
                        {registration.email}
                      </p>

                      <p className="flex items-start gap-3 break-words">
                        <GraduationCap size={18} className="text-indigo-600 shrink-0" />
                        {registration.studentId}
                      </p>

                      {registration.phone && (

                        <p className="flex items-start gap-3 break-words">
                          <Phone size={18} className="text-indigo-600 shrink-0" />
                          {registration.phone}
                        </p>

                      )}

                    </div>

                    {/* Registration Date */}
                    <div className="bg-indigo-50 rounded-lg p-4 mt-6">

                      <p className="text-sm text-indigo-700 font-semibold">
                        <CheckCircle size={16} className="inline mr-2" />
                        Registration Date
                      </p>

                      <p className="text-gray-600 text-sm mt-2">
                        {formatDate(registration.registeredAt)}
                      </p>

                    </div>

                    {/* Cancel Button */}
                    <button
                      onClick={() => handleCancel(registration.id)}
                      className="w-full mt-6 flex items-center justify-center gap-2 border border-red-300 text-red-600 hover:bg-red-50 py-3 rounded-lg font-semibold transition text-sm sm:text-base"
                    >

                      <Trash2 size={18} />
                      Cancel Registration

                    </button>

                  </div>

                </div>

              )

            })}

          </div>

        )}

      </section>

    </div>
  )
}

export default MyRegistrations
