
import React, { Suspense, lazy } from 'react'
import {
  BrowserRouter,
  Routes,
  Route
} from 'react-router-dom'

import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ProtectedRoute from './components/ProtectedRoute'

// Lazy Loading of Pages
const Home = lazy(() => import('./pages/Home'))
const AllEvents = lazy(() => import('./pages/AllEvents'))
const EventDetails = lazy(() => import('./pages/EventDetails'))
const Registration = lazy(() => import('./pages/Registration'))
const MyRegistrations = lazy(() => import('./pages/MyRegistration'))
const AdminDashboard = lazy(() => import('./pages/AdminDashboard'))
const AdminLogin = lazy(() => import('./pages/AdminLogin'))
const AdminRegistrations = lazy(() => import('./pages/AdminRegistrations'))

// About Page
function About() {
  return (
    <div className="min-h-screen bg-slate-50 py-20 px-6">
      <div className="max-w-4xl mx-auto text-center">

        <span className="text-indigo-600 font-semibold uppercase tracking-widest text-sm">
          About Us
        </span>

        <h1 className="text-4xl md:text-5xl font-extrabold text-indigo-950 mt-4">
          About Campus Events
        </h1>

        <p className="text-gray-600 text-lg leading-8 mt-7">
          Campus Events is a platform designed to help students
          discover upcoming college events, participate in
          activities and manage their registrations easily.
        </p>

        <p className="text-gray-600 text-lg leading-8 mt-5">
          Explore technology events, cultural festivals,
          sports competitions and many more campus activities.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">

          <div className="bg-white p-7 rounded-2xl shadow-sm border">
            <h2 className="text-xl font-bold text-indigo-700">
              Discover
            </h2>
            <p className="text-gray-500 mt-3">
              Find exciting campus events.
            </p>
          </div>

          <div className="bg-white p-7 rounded-2xl shadow-sm border">
            <h2 className="text-xl font-bold text-indigo-700">
              Participate
            </h2>
            <p className="text-gray-500 mt-3">
              Register for your favourite activities.
            </p>
          </div>

          <div className="bg-white p-7 rounded-2xl shadow-sm border">
            <h2 className="text-xl font-bold text-indigo-700">
              Celebrate
            </h2>
            <p className="text-gray-500 mt-3">
              Create unforgettable memories.
            </p>
          </div>

        </div>
      </div>
    </div>
  )
}

// Loading Component
function Loading() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center">
      <div className="w-12 h-12 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin"></div>

      <p className="mt-4 text-indigo-700 font-semibold">
        Loading page...
      </p>
    </div>
  )
}

// Main Application
function App() {
  return (
    <BrowserRouter>

      <div className="min-h-screen flex flex-col">

        <Navbar />

        <main className="flex-1">

          {/* React Suspense for Lazy Loading */}
          <Suspense fallback={<Loading />}>

            <Routes>

              <Route path="/" element={<Home />} />

              <Route path="/about" element={<About />} />

              <Route path="/events" element={<AllEvents />} />

              <Route
                path="/events/:id"
                element={<EventDetails />}
              />

              <Route
                path="/register/:id"
                element={<Registration />}
              />

              <Route
                path="/my-registrations"
                element={<MyRegistrations />}
              />

              <Route
                path="/admin-login"
                element={<AdminLogin />}
              />

              <Route
                path="/admin"
                element={
                  <ProtectedRoute>
                    <AdminDashboard />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/admin/registrations"
                element={
                  <ProtectedRoute>
                    <AdminRegistrations />
                  </ProtectedRoute>
                }
              />

              <Route
                path="*"
                element={
                  <div className="text-center py-24">
                    <h1 className="text-4xl font-bold text-indigo-900">
                      404 - Page Not Found
                    </h1>

                    <p className="text-gray-500 mt-3">
                      The page you are looking for does not exist.
                    </p>
                  </div>
                }
              />

            </Routes>

          </Suspense>

        </main>

        <Footer />

      </div>

    </BrowserRouter>
  )
}

export default App
