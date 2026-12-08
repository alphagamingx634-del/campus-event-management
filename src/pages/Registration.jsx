
import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'

import {
  CalendarDays,
  ArrowLeft,
  CheckCircle,
  User,
  Mail,
  Phone,
  GraduationCap
} from 'lucide-react'

import { getEvents } from '../data/eventStorage'

function Registration() {

  const { id } = useParams()
  const navigate = useNavigate()

  const events = getEvents()

  const event = events.find(
    (item) => String(item.id) === String(id)
  )

  const [formData, setFormData] = useState({
    studentName: '',
    email: '',
    studentId: '',
    phone: ''
  })

  const [message, setMessage] = useState('')
  const [success, setSuccess] = useState(false)

  // Event not found
  if (!event) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-4 text-center">

        <h1 className="text-2xl sm:text-3xl font-bold">
          Event Not Found
        </h1>

        <p className="text-gray-500 mt-3">
          The requested event does not exist.
        </p>

        <Link
          to="/events"
          className="mt-6 bg-indigo-600 text-white px-6 py-3 rounded-lg"
        >
          Back to Events
        </Link>

      </div>
    )
  }

  // Handle input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })

    setMessage('')
  }

  // Handle registration
  const handleSubmit = (e) => {

    e.preventDefault()
    setMessage('')

    const {
      studentName,
      email,
      studentId,
      phone
    } = formData

    // Validate fields
    if (
      !studentName.trim() ||
      !email.trim() ||
      !studentId.trim() ||
      !phone.trim()
    ) {
      setMessage('Please fill in all fields.')
      return
    }

    // Validate phone number
    if (!/^\d{10}$/.test(phone.trim())) {
      setMessage('Please enter a valid 10-digit phone number.')
      return
    }

    // Get existing registrations
    let registrations = []

    try {
      registrations = JSON.parse(
        localStorage.getItem('registrations') || '[]'
      )

      if (!Array.isArray(registrations)) {
        registrations = []
      }

    } catch {
      setMessage('Unable to read registration data. Please try again.')
      return
    }

    // Prevent duplicate registration
    const alreadyRegistered = registrations.some(
      (registration) =>
        String(registration.eventId) === String(event.id) &&
        registration.email?.toLowerCase() ===
        email.trim().toLowerCase()
    )

    if (alreadyRegistered) {
      setMessage(
        'You have already registered for this event.'
      )
      return
    }

    // Create registration
    const newRegistration = {
      id: Date.now(),
      studentName: studentName.trim(),
      email: email.trim().toLowerCase(),
      studentId: studentId.trim(),
      phone: phone.trim(),
      eventId: event.id,
      eventName: event.title,
      category: event.category,
      date: event.date,
      location: event.location,
      registeredAt: new Date().toISOString()
    }

    try {
      registrations.push(newRegistration)

      localStorage.setItem(
        'registrations',
        JSON.stringify(registrations)
      )

      setSuccess(true)

    } catch {
      setMessage(
        'Registration could not be saved. Please try again.'
      )
    }

  }

  // Registration success screen
  if (success) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-8">

        <div className="bg-white max-w-lg w-full p-5 sm:p-8 md:p-10 rounded-2xl shadow-lg text-center">

          <CheckCircle
            size={65}
            className="text-green-500 mx-auto"
          />

          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mt-6">
            Registration Successful!
          </h1>

          <p className="text-gray-500 mt-4 text-sm sm:text-base">
            Thank you, {formData.studentName}.
            You have successfully registered for {event.title}.
          </p>

          <div className="bg-green-50 p-4 rounded-lg mt-6 text-left break-words">

            <p className="font-semibold text-green-700">
              Registration Details
            </p>

            <p className="text-gray-600 mt-2 text-sm">
              Event: {event.title}
            </p>

            <p className="text-gray-600 mt-1 text-sm">
              Name: {formData.studentName}
            </p>

            <p className="text-gray-600 mt-1 text-sm">
              Email: {formData.email}
            </p>

          </div>

          <div className="flex flex-col gap-3 mt-7 sm:mt-8">

            <Link
              to="/events"
              className="bg-indigo-600 hover:bg-indigo-700 text-white py-3 px-4 rounded-lg font-semibold"
            >
              Explore More Events
            </Link>

            <button
              onClick={() => navigate('/my-registrations')}
              className="border border-indigo-600 text-indigo-600 hover:bg-indigo-50 py-3 px-4 rounded-lg font-semibold"
            >
              View My Registrations
            </button>

          </div>

        </div>

      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 sm:py-12 px-4 sm:px-6">

      <div className="max-w-3xl mx-auto">

        {/* Back Button */}
        <Link
          to={`/events/${event.id}`}
          className="inline-flex items-center gap-2 text-indigo-600 hover:text-indigo-800 mb-6 sm:mb-8 text-sm sm:text-base"
        >
          <ArrowLeft size={18} />
          Back to Event Details
        </Link>

        <div className="bg-white rounded-xl sm:rounded-2xl shadow-sm border border-gray-200 overflow-hidden">

          {/* Header */}
          <div className="bg-indigo-700 text-white p-5 sm:p-8">

            <p className="text-indigo-200 font-semibold text-sm sm:text-base">
              STUDENT REGISTRATION
            </p>

            <h1 className="text-2xl sm:text-3xl font-bold mt-3">
              Register for Event
            </h1>

            <p className="text-indigo-100 mt-3 text-sm sm:text-base">
              Complete the form below to reserve your participation.
            </p>

          </div>

          {/* Registration Form */}
          <form onSubmit={handleSubmit} className="p-4 sm:p-6 md:p-8">

            {/* Selected Event */}
            <div className="bg-indigo-50 p-4 sm:p-5 rounded-xl mb-7 sm:mb-8">

              <div className="flex items-center gap-3">

                <CalendarDays
                  className="text-indigo-600 shrink-0"
                  size={26}
                />

                <div className="min-w-0">

                  <p className="text-gray-500 text-xs sm:text-sm">
                    Selected Event
                  </p>

                  <h2 className="font-bold text-base sm:text-lg text-gray-900 break-words">
                    {event.title}
                  </h2>

                </div>

              </div>

              <div className="mt-4 text-sm text-gray-600 space-y-2 break-words">

                <p>Category: {event.category || 'General'}</p>

                <p>Date: {event.date || 'Not available'}</p>

                <p>Location: {event.location || 'Not available'}</p>

              </div>

            </div>

            <h2 className="text-lg sm:text-xl font-bold mb-5 sm:mb-6 text-gray-900">
              Student Information
            </h2>

            <div className="space-y-5">

              {/* Student Name */}
              <div>

                <label className="flex items-center gap-2 font-semibold text-gray-700 mb-2 text-sm sm:text-base">
                  <User size={18} />
                  Student Name
                </label>

                <input
                  type="text"
                  name="studentName"
                  value={formData.studentName}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  required
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm sm:text-base outline-none focus:ring-2 focus:ring-indigo-500"
                />

              </div>

              {/* Email */}
              <div>

                <label className="flex items-center gap-2 font-semibold text-gray-700 mb-2 text-sm sm:text-base">
                  <Mail size={18} />
                  Email Address
                </label>

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email address"
                  required
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm sm:text-base outline-none focus:ring-2 focus:ring-indigo-500"
                />

              </div>

              {/* Student ID */}
              <div>

                <label className="flex items-center gap-2 font-semibold text-gray-700 mb-2 text-sm sm:text-base">
                  <GraduationCap size={18} />
                  Student ID
                </label>

                <input
                  type="text"
                  name="studentId"
                  value={formData.studentId}
                  onChange={handleChange}
                  placeholder="Enter your college ID"
                  required
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm sm:text-base outline-none focus:ring-2 focus:ring-indigo-500"
                />

              </div>

              {/* Phone Number */}
              <div>

                <label className="flex items-center gap-2 font-semibold text-gray-700 mb-2 text-sm sm:text-base">
                  <Phone size={18} />
                  Phone Number
                </label>

                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Enter your 10-digit phone number"
                  maxLength={10}
                  required
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm sm:text-base outline-none focus:ring-2 focus:ring-indigo-500"
                />

              </div>

            </div>

            {/* Error Message */}
            {message && (
              <p className="mt-5 bg-red-50 text-red-600 p-3 rounded-lg text-sm">
                {message}
              </p>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full mt-7 sm:mt-8 bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-lg font-semibold transition"
            >
              Submit Registration
            </button>

          </form>

        </div>

      </div>

    </div>
  )
}

export default Registration
