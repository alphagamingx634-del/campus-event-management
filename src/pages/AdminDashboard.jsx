
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

import {
  CalendarDays,
  Users,
  ClipboardList,
  MapPin,
  Clock,
  Plus,
  Pencil,
  Trash2,
  X,
  Download
} from 'lucide-react'

import { getEvents, saveEvents } from '../data/eventStorage'

function AdminDashboard() {
  const [events, setEvents] = useState([])
  const [registrations, setRegistrations] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState(null)

  const [formData, setFormData] = useState({
    title: '',
    category: '',
    date: '',
    location: '',
    description: '',
    image: ''
  })

  useEffect(() => {
    loadDashboard()
  }, [])

  const loadDashboard = () => {
    setEvents(getEvents() || [])

    try {
      const savedRegistrations = JSON.parse(
        localStorage.getItem('registrations') || '[]'
      )

      setRegistrations(
        Array.isArray(savedRegistrations) ? savedRegistrations : []
      )
    } catch (error) {
      console.error('Error loading registrations:', error)
      setRegistrations([])
    }
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const resetForm = () => {
    setFormData({
      title: '',
      category: '',
      date: '',
      location: '',
      description: '',
      image: ''
    })

    setEditingId(null)
    setShowForm(false)
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (
      !formData.title ||
      !formData.category ||
      !formData.date ||
      !formData.location
    ) {
      alert('Please fill in all required fields.')
      return
    }

    let updatedEvents

    if (editingId !== null) {
      updatedEvents = events.map(event =>
        String(event.id) === String(editingId)
          ? { ...event, ...formData }
          : event
      )
    } else {
      const newEvent = {
        id: Date.now().toString(),
        ...formData
      }

      updatedEvents = [...events, newEvent]
    }

    saveEvents(updatedEvents)
    setEvents(updatedEvents)

    alert(
      editingId !== null
        ? 'Event updated successfully!'
        : 'Event added successfully!'
    )

    resetForm()
  }

  const handleEdit = (event) => {
    setFormData({
      title: event.title || event.name || '',
      category: event.category || '',
      date: event.date || '',
      location: event.location || '',
      description: event.description || '',
      image: event.image || ''
    })

    setEditingId(event.id)
    setShowForm(true)

    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
  }

  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this event?'
    )

    if (!confirmDelete) return

    const updatedEvents = events.filter(
      event => String(event.id) !== String(id)
    )

    saveEvents(updatedEvents)
    setEvents(updatedEvents)

    alert('Event deleted successfully!')
  }

  // Export registrations to CSV
  const exportRegistrations = () => {
    if (registrations.length === 0) {
      alert('No registrations available to export.')
      return
    }

    const headers = [
      'Student Name',
      'Email',
      'Student ID',
      'Phone',
      'Event Name',
      'Registration Date'
    ]

    const rows = registrations.map(registration => [
      registration.studentName,
      registration.email,
      registration.studentId,
      registration.phone,
      registration.eventName,
      registration.registeredAt
    ])

    const csvContent = [
      headers,
      ...rows
    ].map(row =>
      row.map(value =>
        `"${String(value || '').replace(/"/g, '""')}"`
      ).join(',')
    ).join('\n')

    const blob = new Blob(
      ['\uFEFF' + csvContent],
      { type: 'text/csv;charset=utf-8;' }
    )

    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')

    link.href = url
    link.download = 'student-registrations.csv'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)

    URL.revokeObjectURL(url)
  }

  // Dashboard statistics
  const totalStudents = new Set(
    registrations.map(item => item.email).filter(Boolean)
  ).size

  // Event-wise registration reports
  const eventReports = events.map(event => {
    const count = registrations.filter(registration =>
      String(registration.eventId) === String(event.id) ||
      (
        !registration.eventId &&
        registration.eventName === (event.title || event.name)
      )
    ).length

    return {
      ...event,
      registrationCount: count
    }
  }).sort((a, b) => b.registrationCount - a.registrationCount)

  const popularEvent = eventReports.length > 0
    ? eventReports[0]
    : null

  const maxRegistrations = Math.max(
    ...eventReports.map(event => event.registrationCount),
    1
  )

  // Recent registrations
  const recentRegistrations = [...registrations]
    .sort((a, b) =>
      new Date(b.registeredAt || 0) -
      new Date(a.registeredAt || 0)
    )
    .slice(0, 5)

  return (
    <div className="min-h-screen bg-slate-100 px-3 py-5 sm:px-6 sm:py-8 lg:px-10">

      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="mb-8 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">

          <div>
            <h1 className="text-2xl font-bold text-slate-800 sm:text-3xl">
              Admin Dashboard
            </h1>

            <p className="mt-2 text-sm text-slate-500 sm:text-base">
              Manage events and student registrations.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:flex">

            <Link
              to="/admin/registrations"
              className="flex items-center justify-center gap-2 rounded-lg bg-green-600 px-4 py-3 text-sm font-medium text-white transition hover:bg-green-700 sm:px-5"
            >
              <ClipboardList size={19} />
              Manage Registrations
            </Link>

            <button
              onClick={exportRegistrations}
              className="flex items-center justify-center gap-2 rounded-lg bg-purple-600 px-4 py-3 text-sm font-medium text-white transition hover:bg-purple-700 sm:px-5"
            >
              <Download size={19} />
              Export Registrations
            </button>

            <button
              onClick={() => {
                resetForm()
                setShowForm(true)
              }}
              className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-3 text-sm font-medium text-white transition hover:bg-blue-700 sm:px-5"
            >
              <Plus size={19} />
              Add New Event
            </button>

          </div>
        </div>

        {/* Statistics */}
        <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">

          <div className="flex items-center gap-4 rounded-xl bg-white p-5 shadow-sm sm:p-6">
            <div className="rounded-xl bg-blue-100 p-3 text-blue-600 sm:p-4">
              <CalendarDays size={26} />
            </div>

            <div>
              <p className="text-sm text-slate-500">Total Events</p>
              <h2 className="text-2xl font-bold text-slate-800 sm:text-3xl">
                {events.length}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-4 rounded-xl bg-white p-5 shadow-sm sm:p-6">
            <div className="rounded-xl bg-green-100 p-3 text-green-600 sm:p-4">
              <ClipboardList size={26} />
            </div>

            <div>
              <p className="text-sm text-slate-500">Total Registrations</p>
              <h2 className="text-2xl font-bold text-slate-800 sm:text-3xl">
                {registrations.length}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-4 rounded-xl bg-white p-5 shadow-sm sm:p-6 sm:col-span-2 lg:col-span-1">
            <div className="rounded-xl bg-purple-100 p-3 text-purple-600 sm:p-4">
              <Users size={26} />
            </div>

            <div>
              <p className="text-sm text-slate-500">Registered Students</p>
              <h2 className="text-2xl font-bold text-slate-800 sm:text-3xl">
                {totalStudents}
              </h2>
            </div>
          </div>

        </div>

        {/* Add / Edit Event Form */}
        {showForm && (
          <div className="mb-8 rounded-xl bg-white p-4 shadow-sm sm:p-6">

            <div className="mb-6 flex items-center justify-between gap-3">
              <h2 className="text-lg font-bold text-slate-800 sm:text-xl">
                {editingId !== null ? 'Edit Event' : 'Add New Event'}
              </h2>

              <button
                onClick={resetForm}
                className="rounded-lg p-2 text-slate-500 transition hover:bg-red-50 hover:text-red-600"
                aria-label="Close form"
              >
                <X size={23} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5">

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Event Name *
                  </label>

                  <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    placeholder="Enter event name"
                    required
                    className="w-full rounded-lg border border-slate-300 p-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Category *
                  </label>

                  <input
                    type="text"
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    placeholder="Example: Technical"
                    required
                    className="w-full rounded-lg border border-slate-300 p-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Event Date *
                  </label>

                  <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    required
                    className="w-full rounded-lg border border-slate-300 p-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Location *
                  </label>

                  <input
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    placeholder="Enter event location"
                    required
                    className="w-full rounded-lg border border-slate-300 p-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Image URL
                  </label>

                  <input
                    type="url"
                    name="image"
                    value={formData.image}
                    onChange={handleChange}
                    placeholder="Paste event image URL"
                    className="w-full rounded-lg border border-slate-300 p-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Event Description
                  </label>

                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    placeholder="Enter event description"
                    rows="4"
                    className="w-full resize-y rounded-lg border border-slate-300 p-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>

              </div>

              <div className="flex flex-col gap-3 sm:flex-row">

                <button
                  type="submit"
                  className="rounded-lg bg-blue-600 px-6 py-3 text-sm font-medium text-white transition hover:bg-blue-700"
                >
                  {editingId !== null ? 'Update Event' : 'Save Event'}
                </button>

                <button
                  type="button"
                  onClick={resetForm}
                  className="rounded-lg bg-slate-200 px-6 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-300"
                >
                  Cancel
                </button>

              </div>
            </form>
          </div>
        )}

        {/* Manage Events */}
        <div className="mb-8 rounded-xl bg-white p-4 shadow-sm sm:p-6">

          <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="text-lg font-bold text-slate-800 sm:text-xl">
              Manage Events
            </h2>

            <Link
              to="/events"
              className="text-sm font-medium text-blue-600 hover:underline"
            >
              View Events
            </Link>
          </div>

          {events.length === 0 ? (
            <p className="text-sm text-slate-500">
              No events available.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[650px] text-left">

                <thead>
                  <tr className="border-b text-sm text-slate-500">
                    <th className="px-3 py-3">Event Name</th>
                    <th className="px-3 py-3">Category</th>
                    <th className="px-3 py-3">Date</th>
                    <th className="px-3 py-3">Location</th>
                    <th className="px-3 py-3">Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {events.map(event => (
                    <tr
                      key={event.id}
                      className="border-b last:border-0 hover:bg-slate-50"
                    >
                      <td className="px-3 py-4 text-sm font-medium text-slate-800">
                        {event.title || event.name}
                      </td>

                      <td className="px-3 py-4 text-sm text-slate-600">
                        {event.category || 'N/A'}
                      </td>

                      <td className="px-3 py-4 text-sm text-slate-600">
                        {event.date || 'N/A'}
                      </td>

                      <td className="px-3 py-4 text-sm text-slate-600">
                        <span className="flex items-center gap-1">
                          <MapPin size={15} />
                          {event.location || 'N/A'}
                        </span>
                      </td>

                      <td className="px-3 py-4">
                        <div className="flex gap-3">
                          <button
                            onClick={() => handleEdit(event)}
                            className="text-blue-600 transition hover:text-blue-800"
                            title="Edit event"
                            aria-label="Edit event"
                          >
                            <Pencil size={19} />
                          </button>

                          <button
                            onClick={() => handleDelete(event.id)}
                            className="text-red-600 transition hover:text-red-800"
                            title="Delete event"
                            aria-label="Delete event"
                          >
                            <Trash2 size={19} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>

              </table>
            </div>
          )}
        </div>

        {/* Recent Registrations */}
        <div className="mb-8 rounded-xl bg-white p-4 shadow-sm sm:p-6">

          <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="text-lg font-bold text-slate-800 sm:text-xl">
              Recent Registrations
            </h2>

            <Link
              to="/admin/registrations"
              className="text-sm font-medium text-blue-600 hover:underline"
            >
              View All
            </Link>
          </div>

          {recentRegistrations.length === 0 ? (
            <p className="text-sm text-slate-500">
              No registrations yet.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px] text-left">

                <thead>
                  <tr className="border-b text-sm text-slate-500">
                    <th className="px-3 py-3">Student Name</th>
                    <th className="px-3 py-3">Email</th>
                    <th className="px-3 py-3">Event</th>
                    <th className="px-3 py-3">Registered On</th>
                  </tr>
                </thead>

                <tbody>
                  {recentRegistrations.map((registration, index) => (
                    <tr
                      key={registration.id || index}
                      className="border-b last:border-0"
                    >
                      <td className="px-3 py-4 text-sm font-medium text-slate-800">
                        {registration.studentName}
                      </td>

                      <td className="px-3 py-4 text-sm text-slate-600">
                        {registration.email}
                      </td>

                      <td className="px-3 py-4 text-sm text-slate-600">
                        {registration.eventName}
                      </td>

                      <td className="px-3 py-4 text-sm text-slate-600">
                        <span className="flex items-center gap-1">
                          <Clock size={15} />
                          {registration.registeredAt
                            ? new Date(
                                registration.registeredAt
                              ).toLocaleDateString()
                            : 'N/A'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>

              </table>
            </div>
          )}
        </div>

        {/* Event-wise Registration Reports */}
        <div className="mt-8 rounded-xl bg-white p-4 shadow-sm sm:p-6">

          <h2 className="mb-6 text-lg font-bold text-slate-800 sm:text-xl">
            Event-wise Registration Reports
          </h2>

          {popularEvent && (
            <div className="mb-8 rounded-xl border border-indigo-100 bg-indigo-50 p-4 sm:p-5">

              <p className="text-sm font-semibold text-indigo-600">
                Most Popular Event
              </p>

              <h3 className="mt-2 break-words text-xl font-bold text-indigo-950 sm:text-2xl">
                {popularEvent.title || popularEvent.name}
              </h3>

              <p className="mt-1 text-sm text-slate-600">
                {popularEvent.registrationCount} student registrations
              </p>

            </div>
          )}

          {eventReports.length === 0 ? (
            <p className="text-sm text-slate-500">
              No events available for reporting.
            </p>
          ) : (
            <div className="space-y-6">

              {eventReports.map(event => (
                <div key={event.id}>

                  <div className="mb-2 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between sm:gap-3">

                    <span className="break-words text-sm font-semibold text-slate-700 sm:text-base">
                      {event.title || event.name}
                    </span>

                    <span className="text-sm font-bold text-indigo-600">
                      {event.registrationCount} registrations
                    </span>

                  </div>

                  <div className="h-4 w-full overflow-hidden rounded-full bg-slate-200">

                    <div
                      className="h-4 rounded-full bg-indigo-600 transition-all duration-500"
                      style={{
                        width: `${(event.registrationCount / maxRegistrations) * 100}%`
                      }}
                    />

                  </div>

                </div>
              ))}

            </div>
          )}

        </div>

      </div>
    </div>
  )
}

export default AdminDashboard
