
import { useState, useEffect } from 'react'
import { getEvents } from '../data/eventStorage'
import { Link } from 'react-router-dom'
import {
  CalendarDays,
  MapPin,
  ArrowRight,
  Users
} from 'lucide-react'

function Home() {

  const [events, setEvents] = useState(() => getEvents())

  useEffect(() => {
    setEvents(getEvents())
  }, [])

  return (
    <div className="w-full overflow-hidden">

      {/* Hero Section */}
      <section className="bg-indigo-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 md:py-24">

          <p className="text-indigo-200 font-semibold mb-4 text-sm sm:text-base">
            WELCOME TO CAMPUS EVENTS
          </p>

          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight max-w-3xl">
            Discover Events.
            <br />
            Connect. Celebrate.
          </h1>

          <p className="text-indigo-100 mt-5 sm:mt-6 text-base sm:text-lg max-w-2xl leading-relaxed">
            Explore exciting college events, register for your
            favourites and make unforgettable campus memories.
          </p>

          <Link
            to="/events"
            className="inline-flex items-center justify-center gap-2 mt-7 sm:mt-8 bg-white text-indigo-700 px-6 sm:px-7 py-3 rounded-lg font-bold hover:bg-indigo-50 transition w-full sm:w-auto"
          >
            Explore Events <ArrowRight size={20} />
          </Link>

        </div>
      </section>

      {/* Events Section */}
      <section
        id="events"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16"
      >

        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-5 mb-8 sm:mb-10">

          <div>
            <p className="text-indigo-600 font-semibold text-sm sm:text-base">
              WHAT'S HAPPENING
            </p>

            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mt-2">
              Upcoming Events
            </h2>

            <p className="text-gray-500 mt-2 text-sm sm:text-base">
              Find events that match your interests.
            </p>
          </div>

          <Link
            to="/events"
            className="text-indigo-600 font-semibold flex items-center gap-2 hover:text-indigo-800 transition"
          >
            View All <ArrowRight size={18} />
          </Link>

        </div>

        {/* Events Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-7">

          {events.slice(0, 3).map((event) => (

            <div
              key={event.id}
              className="bg-white border border-gray-200 rounded-2xl overflow-hidden hover:shadow-lg transition"
            >

              {/* Event Image */}
              <div className="h-44 sm:h-48 bg-gradient-to-br from-indigo-100 to-purple-100 overflow-hidden flex items-center justify-center">

                {event.image || event.imageUrl ? (

                  <img
                    src={event.image || event.imageUrl}
                    alt={event.title}
                    className="w-full h-full object-cover"
                  />

                ) : (

                  <CalendarDays
                    size={55}
                    className="text-indigo-500"
                  />

                )}

              </div>

              {/* Event Information */}
              <div className="p-4 sm:p-6">

                <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-indigo-100 text-indigo-700">
                  {event.category}
                </span>

                <h3 className="text-lg sm:text-xl font-bold text-gray-900 mt-4 break-words">
                  {event.title}
                </h3>

                <p className="text-gray-500 text-sm mt-3 line-clamp-3">
                  {event.description}
                </p>

                <div className="mt-5 space-y-3 text-sm text-gray-600">

                  <p className="flex items-start gap-2 break-words">
                    <CalendarDays size={17} className="text-indigo-600 shrink-0 mt-0.5" />
                    {event.date}
                  </p>

                  <p className="flex items-start gap-2 break-words">
                    <MapPin size={17} className="text-indigo-600 shrink-0 mt-0.5" />
                    {event.location}
                  </p>

                </div>

                <Link
                  to={`/events/${event.id}`}
                  className="block text-center w-full mt-6 bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-lg font-semibold transition"
                >
                  View Details
                </Link>

              </div>

            </div>

          ))}

        </div>

        {events.length === 0 && (
          <p className="text-center text-gray-500 py-10">
            No upcoming events available.
          </p>
        )}

      </section>

      {/* About Section */}
      <section id="about" className="bg-white py-12 sm:py-16">

        <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center">

          <Users
            size={40}
            className="mx-auto text-indigo-600"
          />

          <h2 className="text-2xl sm:text-3xl font-bold mt-4">
            One Platform, Endless Experiences
          </h2>

          <p className="text-gray-500 mt-4 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
            CampusEvents makes it easy for students to discover,
            participate in and manage college events from one place.
          </p>

        </div>

      </section>

    </div>
  )
}

export default Home
