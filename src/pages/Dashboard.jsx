import React, { useEffect, useState } from 'react'
import { getMyComplaints } from '../services/api.js'
import Navbar from '../components/Navbar.jsx'
import StatusPill from '../components/StatusPill.jsx'

export default function Dashboard() {
  const [complaints, setComplaints] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let mounted = true
    getMyComplaints()
      .then(({ data }) => { if (mounted) setComplaints(data) })
      .catch(() => { if (mounted) setError('Could not load your reports right now.') })
      .finally(() => { if (mounted) setLoading(false) })
    return () => { mounted = false }
  }, [])

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="max-w-2xl mx-auto px-4 py-8">
        <h1 className="text-xl font-semibold text-ink mb-6">My reports</h1>

        {loading && <p className="text-muted text-sm">Loading your reports…</p>}
        {error && <p className="text-pending text-sm">{error}</p>}
        {!loading && !error && complaints.length === 0 && (
          <p className="text-muted text-sm">You haven't filed any reports yet — head to Report to file one.</p>
        )}

        <div className="space-y-3">
          {complaints.map((c) => (
            <div key={c._id} className="bg-white rounded-lg shadow-sm p-4">
              <div className="flex items-start justify-between gap-3 flex-wrap">
                <span className="ticket-plate">{c.ticketId}</span>
                <StatusPill status={c.status} />
              </div>
              <p className="text-sm text-ink mt-3">{c.description || 'No description provided'}</p>
              <div className="flex items-center justify-between mt-3 text-xs text-muted">
                <span className="capitalize">{c.issueType?.replace('_', ' ')}</span>
                <span>{c.deptAssigned}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
