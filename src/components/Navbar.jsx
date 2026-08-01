import React from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import Logo from './Logo.jsx'

export default function Navbar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const linkClass = ({ isActive }) =>
    `px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
      isActive ? 'bg-coral text-ink' : 'text-white/80 hover:text-white'
    }`

  return (
    <nav className="bg-ink px-4 sm:px-6 py-3 flex items-center justify-between">
      <Logo variant="light" size={28} />
      <div className="flex items-center gap-2">
        <NavLink to="/chat" className={linkClass}>Report</NavLink>
        <NavLink to="/dashboard" className={linkClass}>My reports</NavLink>
        {user && (
          <button
            onClick={handleLogout}
            className="focus-ring ml-2 text-sm text-white/70 hover:text-white px-3 py-1.5"
          >
            Sign out
          </button>
        )}
      </div>
    </nav>
  )
}
