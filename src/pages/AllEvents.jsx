
import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
  CalendarDays,
  MapPin,
  Search,
  Filter,
  ArrowRight,
  Calendar,
  Sparkles,
  ArrowUpDown
} from 'lucide-react'

import { getEvents } from '../data/eventStorage'

function AllEvents() {
  const [events, setEvents] = useState([])
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [sortBy, setSortBy] = useState('upcoming')

  useEffect(() => {
    setEvents(getEvents())
  }, [])

  const categories = [
    'All',
    ...new Set(
      events.map(event => event.category).filter(Boolean)
    )
  ]

  // Search, Filter and Sort Events
  const filteredEvents = events
    .filter(event => {
      const searchText = search.toLowerCase()

      const matchesSearch =
        (event.title || event.name || '').toLowerCase().includes(searchText) ||
        (event.description || '').toLowerCase().includes(searchText) ||
        (event.location || '').toLowerCase().includes(searchText)

      const matchesCategory =
        category === 'All' || event.category === category

      return matchesSearch && matchesCategory
    })
    .sort((a, b) => {
      if (sortBy === 'upcoming') {
        return new Date(a.date || '9999-12-31') -
          new Date(b.date || '9999-12-31')
      }

      if (sortBy === 'latest') {
        return new Date(b.date || '0001-01-01') -
          new Date(a.date || '0001-01-01')
      }

      if (sortBy === 'name') {
        return (a.title || a.name || '').localeCompare(
          b.title || b.name || ''
        )
      }

      return 0
    })

  const defaultImage =
    'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=900'

  return (
    <div className="min-h-screen bg-slate-50">

      {/* Page Header */}
      <section className="bg-gradient-to-r from-indigo-950 via-indigo-800 to-violet-700 text-white">

        <div className="max-w-7xl mx-auto px-6 py-16 md:py-20">

          <div className="flex items-center gap-2 text-indigo-200 mb-4">
            <Sparkles size={20} />
            <span className="font-semibold text-sm uppercase tracking-widest">
              Campus Events
            </span>
          </div>

          <h1 className="text-4xl md:text-5xl font-extrabold">
            Explore All Events
          </h1>

          <p className="text-indigo-100 mt-4 text-lg max-w-2xl leading-relaxed">
            Discover exciting events happening on your campus.
            Find your interests, connect with others and register today!
          </p>

          <div className="mt-7 flex items-center gap-3 text-indigo-100">
            <Calendar size={19} />
            <span className="text-sm">
              Discover. Participate. Celebrate.
            </span>
          </div>

        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-7xl mx-auto px-6 py-12">

        {/* Search, Category Filter and Sorting */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-5 md:p-6 mb-9">

          <div className="flex flex-col md:flex-row gap-4">

            {/* Search */}
            <div className="relative flex-1">

              <Search
                size={21}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                type="text"
                placeholder="Search events by name, description or location..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="w-full border border-slate-200 rounded-xl py-3.5 pl-12 pr-4 outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
              />

            </div>

            {/* Category Filter */}
            <div className="relative md:w-56">

              <Filter
                size={19}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
              />

              <select
                value={category}
                onChange={e => setCategory(e.target.value)}
                className="w-full appearance-none border border-slate-200 rounded-xl py-3.5 pl-11 pr-4 bg-white outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer"
              >

                {categories.map(cat => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}

              </select>

            </div>

            {/* Sort Events */}
            <div className="relative md:w-56">

              <ArrowUpDown
                size={19}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
              />

              <select
                value={sortBy}
                onChange={e => setSortBy(e.target.value)}
                className="w-full appearance-none border border-slate-200 rounded-xl py-3.5 pl-11 pr-4 bg-white outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer"
              >

                <option value="upcoming">
                  Upcoming Events
                </option>

                <option value="latest">
                  Latest Events
                </option>

                <option value="name">
                  Event Name (A-Z)
                </option>

              </select>

            </div>

          </div>

        </div>

        {/* Results Heading */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-7">

          <div>

            <h2 className="text-2xl font-bold text-slate-900">
              Upcoming Events
            </h2>

            <p className="text-slate-500 mt-1">
              Find something exciting to participate in.
            </p>

          </div>

          <div className="bg-indigo-50 text-indigo-700 px-4 py-2 rounded-full text-sm font-semibold w-fit">
            {filteredEvents.length} Events Found
          </div>

        </div>

        {/* Event Cards */}
        {filteredEvents.length > 0 ? (

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">

            {filteredEvents.map((event, index) => (

              <div
                key={event.id || index}
                className="group bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col"
              >

                {/* Image */}
                <div className="relative h-52 overflow-hidden bg-indigo-100">

                  <img
                    src={event.image || event.imageUrl || defaultImage}
                    alt={event.title || event.name || 'Campus event'}
                    onError={e => {
                      e.currentTarget.onerror = null
                      e.currentTarget.src = defaultImage
                    }}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />

                  {/* Category */}
                  <span className="absolute top-4 left-4 bg-indigo-600 text-white px-4 py-1.5 rounded-full text-xs font-bold shadow">
                    {event.category || 'General'}
                  </span>

                </div>

                {/* Event Information */}
                <div className="p-6 flex flex-col flex-1">

                  <h3 className="text-xl font-bold text-slate-900 group-hover:text-indigo-700 transition">
                    {event.title || event.name}
                  </h3>

                  <p className="text-slate-500 text-sm mt-3 leading-6 line-clamp-2">
                    {event.description ||
                      'Join us for an exciting campus event!'}
                  </p>

                  {/* Event Details */}
                  <div className="mt-5 space-y-3">

                    <div className="flex items-center gap-3 text-sm text-slate-600">

                      <CalendarDays
                        size={18}
                        className="text-indigo-600 shrink-0"
                      />

                      <span>
                        {event.date || 'Date to be announced'}
                      </span>

                    </div>

                    <div className="flex items-center gap-3 text-sm text-slate-600">

                      <MapPin
                        size={18}
                        className="text-indigo-600 shrink-0"
                      />

                      <span>
                        {event.location || 'Location to be announced'}
                      </span>

                    </div>

                  </div>

                  {/* View Details Button */}
                  <div className="mt-auto pt-6">

                    <Link
                      to={`/events/${event.id}`}
                      className="flex items-center justify-center gap-2 w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-xl font-semibold transition duration-200"
                    >
                      View Details
                      <ArrowRight size={18} />
                    </Link>

                  </div>

                </div>

              </div>

            ))}

          </div>

        ) : (

          /* No Events Found */
          <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center">

            <CalendarDays
              size={55}
              className="mx-auto text-indigo-400 mb-5"
            />

            <h2 className="text-2xl font-bold text-slate-900">
              No Events Found
            </h2>

            <p className="text-slate-500 mt-3">
              No events match your search.
              Try another keyword or category.
            </p>

            <button
              onClick={() => {
                setSearch('')
                setCategory('All')
                setSortBy('upcoming')
              }}
              className="mt-6 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl font-semibold transition"
            >
              Clear Filters
            </button>

          </div>

        )}

      </section>

    </div>
  )
}

export default AllEvents
