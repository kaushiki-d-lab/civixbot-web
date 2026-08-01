import React from 'react'

const STYLES = {
  pending: 'bg-pending/10 text-pending border-pending/30',
  in_review: 'bg-review/10 text-review border-review/30',
  resolved: 'bg-resolved/10 text-resolved border-resolved/30'
}

const LABELS = {
  pending: 'Pending',
  in_review: 'In review',
  resolved: 'Resolved'
}

export default function StatusPill({ status = 'pending' }) {
  const key = STYLES[status] ? status : 'pending'
  return (
    <span className={`inline-block text-xs font-medium px-2.5 py-1 rounded-full border ${STYLES[key]}`}>
      {LABELS[key] || status}
    </span>
  )
}
