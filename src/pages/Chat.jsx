import React, { useState, useRef, useEffect } from 'react'
import { fileComplaint } from '../services/api.js'
import Navbar from '../components/Navbar.jsx'
import { CameraIcon } from '../components/Icons.jsx'

const WELCOME = {
  id: 'welcome',
  from: 'bot',
  text: 'Hi! Share a photo of the civic issue, or describe it in words — pothole, garbage, water logging, sewage, or a broken streetlight.'
}

export default function Chat() {
  const [messages, setMessages] = useState([WELCOME])
  const [text, setText] = useState('')
  const [imageFile, setImageFile] = useState(null)
  const [imagePreview, setImagePreview] = useState(null)
  const [sending, setSending] = useState(false)
  const bottomRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const handleImagePick = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    setImageFile(file)
    setImagePreview(URL.createObjectURL(file))
  }

  const getGps = () =>
    new Promise((resolve) => {
      if (!navigator.geolocation) return resolve(null)
      navigator.geolocation.getCurrentPosition(
        (pos) => resolve({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
        () => resolve(null),
        { timeout: 4000 }
      )
    })

  const handleSend = async () => {
    if (!text.trim() && !imageFile) return

    const userMsg = {
      id: crypto.randomUUID(),
      from: 'user',
      text: text.trim(),
      image: imagePreview
    }
    setMessages((prev) => [...prev, userMsg])
    setSending(true)

    const descriptionSnapshot = text.trim()
    const imageSnapshot = imageFile
    setText('')
    setImageFile(null)
    setImagePreview(null)

    try {
      const gps = await getGps()
      const { data } = await fileComplaint(imageSnapshot, descriptionSnapshot, gps)
      setMessages((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          from: 'bot',
          text: `Complaint filed successfully.`,
          ticket: data.ticketId,
          issueType: data.issueType,
          status: data.status
        }
      ])
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          from: 'bot',
          text: 'Something went wrong filing that complaint. Please try again in a moment.'
        }
      ])
    } finally {
      setSending(false)
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <div className="flex-1 overflow-y-auto px-4 py-6 max-w-2xl w-full mx-auto space-y-4">
        {messages.map((m) => (
          <div key={m.id} className={`flex ${m.from === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div
              className={`max-w-[80%] rounded-lg px-4 py-3 text-sm ${
                m.from === 'user' ? 'bg-ink text-white' : 'bg-white text-ink shadow-sm'
              }`}
            >
              {m.image && (
                <img src={m.image} alt="Reported issue" className="rounded-md mb-2 max-h-48 object-cover" />
              )}
              {m.text && <p>{m.text}</p>}
              {m.ticket && (
                <div className="mt-2 space-y-1">
                  <span className="ticket-plate">{m.ticket}</span>
                  <p className="text-xs text-muted">
                    Issue type: <span className="font-medium text-ink">{m.issueType}</span> · Status:{' '}
                    <span className="font-medium text-ink">{m.status}</span>
                  </p>
                </div>
              )}
            </div>
          </div>
        ))}
        {sending && (
          <div className="flex justify-start">
            <div className="bg-white rounded-lg px-4 py-3 text-sm text-muted shadow-sm">Filing your complaint…</div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      <div className="border-t border-gray-200 bg-white px-4 py-3">
        <div className="max-w-2xl mx-auto">
          {imagePreview && (
            <div className="mb-2 flex items-center gap-2">
              <img src={imagePreview} alt="Selected preview" className="h-14 w-14 object-cover rounded-md" />
              <button
                onClick={() => { setImageFile(null); setImagePreview(null) }}
                className="text-xs text-muted underline"
              >
                Remove photo
              </button>
            </div>
          )}
          <div className="flex items-end gap-2">
            <label className="focus-ring cursor-pointer text-ink shrink-0 border border-gray-300 rounded-md px-3 py-2.5 flex items-center">
              <CameraIcon width={18} height={18} />
              <input type="file" accept="image/*" onChange={handleImagePick} className="hidden" />
            </label>
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Describe the issue…"
              rows={1}
              className="focus-ring flex-1 border border-gray-300 rounded-md px-3 py-2.5 text-sm resize-none"
            />
            <button
              onClick={handleSend}
              disabled={sending}
              className="focus-ring shrink-0 bg-coral text-ink font-medium px-4 py-2.5 rounded-md hover:brightness-95 disabled:opacity-60"
            >
              Send
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
