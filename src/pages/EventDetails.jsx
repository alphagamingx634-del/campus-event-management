
import { Link, useParams } from 'react-router-dom'

import {
  CalendarDays,
  MapPin,
  ArrowLeft,
  Users
} from 'lucide-react'

import { getEvents } from '../data/eventStorage'

function EventDetails() {

  const { id } = useParams()

  const events = getEvents()

  const event = events.find(
    (item) => String(item.id) === String(id)
  )

  // Event not found
  if (!event) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-4 text-center">

        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
          Event Not Found
        </h1>

        <p className="text-gray-500 mt-3 text-sm sm:text-base">
          Sorry, the requested event does not exist.
        </p>

        <Link
          to="/events"
          className="mt-6 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-lg"
        >
          Back to Events
        </Link>

      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 w-full overflow-hidden">

      {/* Header */}
      <section className="bg-indigo-700 text-white py-10 sm:py-14">

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <Link
            to="/events"
            className="inline-flex items-center gap-2 text-indigo-200 hover:text-white mb-7 sm:mb-8 text-sm sm:text-base"
          >
            <ArrowLeft size={18} />
            Back to Events
          </Link>

          <div>
            <span className="inline-block bg-white text-indigo-700 px-4 py-2 rounded-full text-xs sm:text-sm font-bold">
              {event.category || 'General'}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-5 sm:mt-6 break-words">
            {event.title}
          </h1>

          <p className="text-indigo-100 mt-4 text-base sm:text-lg leading-relaxed max-w-4xl">
            {event.description || 'No description available.'}
          </p>

        </div>

      </section>

      {/* Event Information */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">

        {/* Event Image */}
        <div className="mb-8 sm:mb-10">

          {event.image || event.imageUrl ? (

            <img
              src={event.image || event.imageUrl}
              alt={event.title}
              className="w-full h-56 sm:h-72 md:h-96 object-cover rounded-xl sm:rounded-2xl shadow-md"
            />

          ) : (

            <div className="w-full h-56 sm:h-72 md:h-96 bg-gray-200 rounded-xl sm:rounded-2xl flex items-center justify-center">

              <p className="text-gray-500 text-sm sm:text-base">
                Event image not available
              </p>

            </div>

          )}

        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-8">

          {/* Main Details */}
          <div className="lg:col-span-2 bg-white rounded-xl sm:rounded-2xl shadow-sm border border-gray-200 p-5 sm:p-8">

            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-5 sm:mb-6">
              About This Event
            </h2>

            <p className="text-gray-600 leading-7 sm:leading-8 text-sm sm:text-base break-words">
              {event.description || 'No description available.'}
            </p>

            <h3 className="text-lg sm:text-xl font-bold mt-7 sm:mt-8 mb-4">
              Event Information
            </h3>

            <div className="space-y-5">

              {/* Event Date */}
              <div className="flex items-center gap-3 sm:gap-4">

                <div className="bg-indigo-100 text-indigo-600 p-2.5 sm:p-3 rounded-lg shrink-0">
                  <CalendarDays size={22} />
                </div>

                <div className="min-w-0">
                  <p className="text-gray-500 text-xs sm:text-sm">
                    Event Date
                  </p>

                  <p className="font-semibold text-gray-900 text-sm sm:text-base break-words">
                    {event.date || 'Date not available'}
                  </p>
                </div>

              </div>

              {/* Event Location */}
              <div className="flex items-center gap-3 sm:gap-4">

                <div className="bg-indigo-100 text-indigo-600 p-2.5 sm:p-3 rounded-lg shrink-0">
                  <MapPin size={22} />
                </div>

                <div className="min-w-0">
                  <p className="text-gray-500 text-xs sm:text-sm">
                    Event Location
                  </p>

                  <p className="font-semibold text-gray-900 text-sm sm:text-base break-words">
                    {event.location || 'Location not available'}
                  </p>
                </div>

              </div>

              {/* Event Category */}
              <div className="flex items-center gap-3 sm:gap-4">

                <div className="bg-indigo-100 text-indigo-600 p-2.5 sm:p-3 rounded-lg shrink-0">
                  <Users size={22} />
                </div>

                <div className="min-w-0">
                  <p className="text-gray-500 text-xs sm:text-sm">
                    Event Category
                  </p>

                  <p className="font-semibold text-gray-900 text-sm sm:text-base break-words">
                    {event.category || 'General'}
                  </p>
                </div>

              </div>

            </div>

          </div>

          {/* Registration Card */}
          <div className="bg-white rounded-xl sm:rounded-2xl shadow-sm border border-gray-200 p-5 sm:p-8 h-fit">

            <h2 className="text-xl font-bold text-gray-900">
              Event Registration
            </h2>

            <p className="text-gray-500 mt-3 text-sm sm:text-base">
              Interested in participating in this event?
            </p>

            <div className="bg-indigo-50 rounded-lg p-4 mt-5 sm:mt-6">

              <p className="text-indigo-700 font-semibold">
                Ready to Participate?
              </p>

              <p className="text-indigo-600 text-sm mt-2">
                Register now to participate in this event.
              </p>

            </div>

            <Link
              to={`/register/${event.id}`}
              className="block text-center mt-5 sm:mt-6 bg-indigo-600 hover:bg-indigo-700 text-white py-3 px-4 rounded-lg font-semibold transition w-full"
            >
              Register for Event
            </Link>

            <Link
              to="/events"
              className="block text-center mt-4 border border-indigo-600 text-indigo-600 hover:bg-indigo-50 py-3 px-4 rounded-lg font-semibold transition w-full"
            >
              Explore More Events
            </Link>

          </div>

        </div>

      </section>

    </div>
  )
}

export default EventDetails
