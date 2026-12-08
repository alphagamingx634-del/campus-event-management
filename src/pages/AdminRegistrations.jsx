
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

import {
  ClipboardList,
  Search,
  Trash2,
  ArrowLeft,
  User,
  Mail,
  Phone,
  GraduationCap,
  CalendarDays
} from 'lucide-react'

function AdminRegistrations() {
  const [registrations, setRegistrations] = useState([])
  const [search, setSearch] = useState('')

  useEffect(() => {
    loadRegistrations()
  }, [])

  const loadRegistrations = () => {
    try {
      const saved = JSON.parse(
        localStorage.getItem('registrations') || '[]'
      )

      setRegistrations(Array.isArray(saved) ? saved : [])
    } catch (error) {
      console.error('Error loading registrations:', error)
      setRegistrations([])
    }
  }

  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this registration?'
    )

    if (!confirmDelete) return

    const updatedRegistrations = registrations.filter(
      item => String(item.id) !== String(id)
    )

    localStorage.setItem(
      'registrations',
      JSON.stringify(updatedRegistrations)
    )

    setRegistrations(updatedRegistrations)
  }

  const filteredRegistrations = registrations.filter(item => {
    const searchText = search.toLowerCase()

    return (
      (item.studentName || '').toLowerCase().includes(searchText) ||
      (item.email || '').toLowerCase().includes(searchText) ||
      (item.eventName || '').toLowerCase().includes(searchText) ||
      String(item.studentId || '').toLowerCase().includes(searchText)
    )
  })

  return (
    <div className="min-h-screen bg-slate-100 px-3 py-5 sm:px-6 sm:py-8 lg:px-10">

      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="mb-8 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">

          <div>
            <Link
              to="/admin"
              className="mb-4 inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 hover:underline"
            >
              <ArrowLeft size={18} />
              Back to Dashboard
            </Link>

            <h1 className="text-2xl font-bold text-slate-800 sm:text-3xl">
              Manage Registrations
            </h1>

            <p className="mt-2 text-sm text-slate-500 sm:text-base">
              View and manage student event registrations.
            </p>
          </div>

          {/* Registration Count */}
          <div className="flex items-center gap-4 rounded-xl bg-white p-5 shadow-sm sm:min-w-64">
            <div className="rounded-xl bg-indigo-100 p-3 text-indigo-600">
              <ClipboardList size={26} />
            </div>

            <div>
              <p className="text-sm text-slate-500">
                Total Registrations
              </p>

              <h2 className="text-2xl font-bold text-slate-800 sm:text-3xl">
                {registrations.length}
              </h2>
            </div>
          </div>

        </div>

        {/* Search */}
        <div className="mb-6 rounded-xl bg-white p-4 shadow-sm sm:p-5">

          <div className="relative">
            <Search
              size={20}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by student name, email, ID or event..."
              className="w-full rounded-lg border border-slate-300 py-3 pl-11 pr-4 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
            />
          </div>

          <p className="mt-3 text-xs text-slate-500">
            Showing {filteredRegistrations.length} of {registrations.length} registrations
          </p>

        </div>

        {/* Registrations */}
        <div className="rounded-xl bg-white p-4 shadow-sm sm:p-6">

          <h2 className="mb-5 text-lg font-bold text-slate-800 sm:text-xl">
            Student Registrations
          </h2>

          {filteredRegistrations.length === 0 ? (

            <div className="py-12 text-center">

              <ClipboardList
                size={45}
                className="mx-auto mb-3 text-slate-300"
              />

              <p className="text-sm text-slate-500">
                {registrations.length === 0
                  ? 'No registrations available.'
                  : 'No matching registrations found.'}
              </p>

            </div>

          ) : (

            <>
              {/* Mobile Cards */}
              <div className="space-y-4 md:hidden">

                {filteredRegistrations.map((item, index) => (

                  <div
                    key={item.id || index}
                    className="rounded-xl border border-slate-200 p-4"
                  >

                    <div className="mb-4 flex items-start justify-between gap-3">

                      <div className="min-w-0">
                        <h3 className="break-words font-semibold text-slate-800">
                          {item.studentName || 'N/A'}
                        </h3>

                        <p className="mt-1 break-all text-sm text-slate-500">
                          {item.eventName || 'N/A'}
                        </p>
                      </div>

                      <button
                        onClick={() => handleDelete(item.id)}
                        className="shrink-0 rounded-lg bg-red-50 p-2 text-red-600 transition hover:bg-red-100"
                        title="Delete registration"
                        aria-label="Delete registration"
                      >
                        <Trash2 size={18} />
                      </button>

                    </div>

                    <div className="space-y-3 text-sm text-slate-600">

                      <div className="flex items-start gap-2">
                        <Mail size={17} className="mt-0.5 shrink-0 text-slate-400" />
                        <span className="break-all">
                          {item.email || 'N/A'}
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <GraduationCap size={17} className="shrink-0 text-slate-400" />
                        <span>Student ID: {item.studentId || 'N/A'}</span>
                      </div>

                      <div className="flex items-center gap-2">
                        <Phone size={17} className="shrink-0 text-slate-400" />
                        <span>{item.phone || 'N/A'}</span>
                      </div>

                      <div className="flex items-center gap-2">
                        <CalendarDays size={17} className="shrink-0 text-slate-400" />
                        <span>{item.date || 'N/A'}</span>
                      </div>

                    </div>

                  </div>

                ))}

              </div>

              {/* Tablet and Desktop Table */}
              <div className="hidden overflow-x-auto md:block">

                <table className="w-full min-w-[750px] text-left">

                  <thead>
                    <tr className="border-b text-sm text-slate-500">
                      <th className="px-3 py-3">Student Name</th>
                      <th className="px-3 py-3">Email</th>
                      <th className="px-3 py-3">Student ID</th>
                      <th className="px-3 py-3">Phone</th>
                      <th className="px-3 py-3">Event</th>
                      <th className="px-3 py-3">Date</th>
                      <th className="px-3 py-3">Action</th>
                    </tr>
                  </thead>

                  <tbody>
                    {filteredRegistrations.map((item, index) => (

                      <tr
                        key={item.id || index}
                        className="border-b last:border-0 hover:bg-slate-50"
                      >

                        <td className="px-3 py-4 text-sm font-medium text-slate-800">
                          {item.studentName || 'N/A'}
                        </td>

                        <td className="px-3 py-4 text-sm text-slate-600">
                          {item.email || 'N/A'}
                        </td>

                        <td className="px-3 py-4 text-sm text-slate-600">
                          {item.studentId || 'N/A'}
                        </td>

                        <td className="px-3 py-4 text-sm text-slate-600">
                          {item.phone || 'N/A'}
                        </td>

                        <td className="px-3 py-4 text-sm text-slate-600">
                          {item.eventName || 'N/A'}
                        </td>

                        <td className="px-3 py-4 text-sm text-slate-600">
                          {item.date || 'N/A'}
                        </td>

                        <td className="px-3 py-4">
                          <button
                            onClick={() => handleDelete(item.id)}
                            className="text-red-600 transition hover:text-red-800"
                            title="Delete registration"
                            aria-label="Delete registration"
                          >
                            <Trash2 size={19} />
                          </button>
                        </td>

                      </tr>

                    ))}
                  </tbody>

                </table>

              </div>
            </>

          )}

        </div>

      </div>
    </div>
  )
}

export default AdminRegistrations
