import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { registerUser } from '../services/api.js'
import { useAuth } from '../context/AuthContext.jsx'
import Logo from '../components/Logo.jsx'
import CityscapeHero from '../components/CityscapeHero.jsx'

export default function Register() {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const { data } = await registerUser(name, phone, email)
      login(data.user, data.token)
      navigate('/chat')
    } catch (err) {
      setError(err.response?.data?.error || 'Could not create your account. Try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <CityscapeHero className="min-h-screen flex flex-col">
      <div className="relative z-10 px-6 sm:px-10 py-6">
        <Logo variant="light" size={36} />
      </div>

      <div className="relative z-10 flex-1 flex items-center justify-center px-4 pb-16">
        <div className="w-full max-w-sm">
          <div className="text-center mb-6">
            <h1 className="text-2xl sm:text-3xl font-display font-semibold text-white">Create your account</h1>
            <p className="text-white/60 text-sm mt-1">Takes less than a minute.</p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="bg-black/45 backdrop-blur-xl border border-white/10 rounded-2xl p-6 space-y-4 shadow-2xl"
          >
            <div>
              <label className="block text-sm font-medium text-white/90 mb-1">Full name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="focus-ring w-full bg-white/10 border border-white/20 text-white placeholder-white/40 rounded-md px-3 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-white/90 mb-1">Phone number</label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="98xxxxxxxx"
                className="focus-ring w-full bg-white/10 border border-white/20 text-white placeholder-white/40 rounded-md px-3 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-white/90 mb-1">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="focus-ring w-full bg-white/10 border border-white/20 text-white placeholder-white/40 rounded-md px-3 py-2.5 text-sm"
              />
            </div>

            {error && <p className="text-sm text-danger">{error}</p>}

            <button
              type="submit"
              disabled={loading}
              className="focus-ring btn-3d w-full bg-coral text-ink rounded-md py-2.5 font-medium hover:bg-coralBright transition-colors disabled:opacity-60"
            >
              {loading ? 'Creating account…' : 'Create account'}
            </button>
          </form>

          <p className="text-center text-sm text-white/60 mt-5">
            Already registered? <Link to="/login" className="text-white font-medium underline">Sign in</Link>
          </p>
        </div>
      </div>
    </CityscapeHero>
  )
}
