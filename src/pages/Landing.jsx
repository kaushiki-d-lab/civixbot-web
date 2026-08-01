import React from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import Logo from '../components/Logo.jsx'
import CityscapeHero from '../components/CityscapeHero.jsx'
import TiltCard from '../components/TiltCard.jsx'
import { CameraIcon, ScanIcon, RouteIcon, PinIcon, ChatIcon, ChartIcon } from '../components/Icons.jsx'

const FEATURES = [
  {
    icon: ScanIcon,
    title: 'AI-powered detection',
    desc: 'CivixBot identifies civic issues — potholes, garbage, water logging — straight from the photo, no manual tagging.',
    big: true
  },
  {
    icon: CameraIcon,
    title: 'Image-based reporting',
    desc: 'One photo replaces a form. That\u2019s the entire filing step.'
  },
  {
    icon: RouteIcon,
    title: 'Auto department routing',
    desc: 'Classified and forwarded to the right municipal department instantly.'
  },
  {
    icon: PinIcon,
    title: 'Real-time tracking',
    desc: 'Every ticket status, visible end to end.'
  },
  {
    icon: ChatIcon,
    title: 'Conversational interface',
    desc: 'A chat-style flow anyone can use, no technical literacy required.'
  },
  {
    icon: ChartIcon,
    title: 'Analytics for officials',
    desc: 'Departments see volume, resolution rates, and recurring hotspots.'
  }
]

const CHALLENGES = [
  { n: '01', label: 'Manual reporting', detail: 'takes time, often goes unaddressed' },
  { n: '02', label: 'No photo-based tools', detail: 'shuts out non-technical users' },
  { n: '03', label: 'Low participation', detail: 'complaints feel like they vanish' },
  { n: '04', label: 'No accountability', detail: 'no tracking, no follow-up' }
]

const STEPS = [
  { step: '01', title: 'Snap', desc: 'Photograph the issue — a pothole, an overflowing bin, a broken streetlight.' },
  { step: '02', title: 'Report', desc: 'CivixBot\u2019s model identifies it and routes it to the right department.' },
  { step: '03', title: 'Resolve', desc: 'Track the ticket live, from submitted to in-progress to resolved.' }
]

export default function Landing() {
  const { token } = useAuth()
  const primaryCta = token ? '/chat' : '/register'

  return (
    <div className="min-h-screen bg-paper overflow-x-hidden">
      {/* Hero */}
      <CityscapeHero className="relative pb-16">
        <div className="relative z-10 px-6 sm:px-10 py-6 flex items-center justify-between">
          <Logo variant="light" size={34} />
          <div className="flex items-center gap-3">
            {!token && (
              <Link to="/login" className="focus-ring text-white/80 hover:text-white text-sm font-medium px-3 py-2">
                Sign in
              </Link>
            )}
            <Link
              to={primaryCta}
              className="focus-ring bg-coral text-ink text-sm font-medium px-4 py-2 rounded-md hover:bg-coralBright transition-colors"
            >
              Report a Problem
            </Link>
          </div>
        </div>

        <div className="relative z-10 px-6 sm:px-10 pt-10 pb-16 sm:pt-16 sm:pb-24 max-w-3xl">
          <span className="text-coral font-mono text-xs tracking-[0.2em] uppercase">Civic reporting, reinvented</span>
          <h1 className="font-display font-semibold text-white leading-[1.05] text-4xl sm:text-6xl mt-4">
            Snap. Report.<br />Resolve.
          </h1>
          <p className="text-white/70 text-base sm:text-lg mt-6 max-w-xl">
            A photo of a pothole, an overflowing bin, or water logging becomes a tracked
            complaint routed straight to the right municipal department. No forms, no
            follow-up calls.
          </p>
          <div className="flex flex-wrap items-center gap-3 mt-8">
            <Link
              to={primaryCta}
              className="focus-ring btn-3d bg-coral text-ink font-medium px-6 py-3 rounded-md hover:bg-coralBright transition-colors"
            >
              Report a Problem →
            </Link>
            <a href="#how-it-works" className="focus-ring text-white/80 hover:text-white font-medium px-4 py-3">
              See how it works
            </a>
          </div>
        </div>

        {/* angled seam into the next section — breaks the stacked-rectangle look */}
        <div
          className="absolute bottom-0 left-0 right-0 h-14 sm:h-20 bg-[#EEF2FA]"
          style={{ clipPath: 'polygon(0 100%, 100% 40%, 100% 100%)' }}
        />
      </CityscapeHero>

      {/* What is CivixBot — split, left-aligned copy vs. the problem it solves */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#EEF2FA] to-paper">
        <div
          className="absolute -left-20 top-10 w-72 h-72 rounded-full bg-review/20 blur-3xl pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="absolute right-0 bottom-0 w-64 h-64 rounded-full bg-coral/20 blur-3xl pointer-events-none"
          aria-hidden="true"
        />
        <div className="relative max-w-6xl mx-auto px-6 py-14 sm:py-20 grid lg:grid-cols-[1.1fr_0.9fr] gap-12 lg:gap-16">
          <div>
            <span className="text-amberDeep font-mono text-xs tracking-[0.2em] uppercase">What is CivixBot</span>
            <h2 className="font-display text-2xl sm:text-4xl font-semibold text-ink mt-3 leading-tight">
              Civic complaints,<br />without the friction
            </h2>
            <p className="text-muted mt-5 leading-relaxed max-w-md">
              Most complaint systems still rely on manual forms or in-person visits. CivixBot
              replaces that with a single photo — its image-recognition model classifies the
              issue, tags the location, and hands it to the correct department automatically.
            </p>
          </div>
          <div className="border-l-2 border-coral/30 pl-6 sm:pl-8">
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-muted mb-5">The problem today</p>
            <div className="space-y-5">
              {CHALLENGES.map((c) => (
                <div key={c.n} className="flex items-start gap-4">
                  <span className="font-mono text-2xl text-coral font-semibold leading-none">{c.n}</span>
                  <div>
                    <p className="text-ink font-medium text-sm">{c.label}</p>
                    <p className="text-muted text-sm">{c.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features — asymmetric bento, not a uniform 3-col grid */}
      <section className="relative overflow-hidden bg-ink py-14 sm:py-20">
        <div
          className="absolute left-1/2 -translate-x-1/2 -top-40 w-[32rem] h-[32rem] rounded-full bg-review/15 blur-3xl pointer-events-none"
          aria-hidden="true"
        />
        <div className="relative max-w-6xl mx-auto px-6">
          <span className="text-coral font-mono text-xs tracking-[0.2em] uppercase">What it does</span>
          <h2 className="font-display text-2xl sm:text-4xl font-semibold text-white mt-3 mb-10 max-w-lg">
            Everything a report needs, built in
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {FEATURES.map((f, i) => {
              const accents = ['coral', 'teal', 'review', 'coral']
              const accent = accents[i % accents.length]
              return (
                <TiltCard
                  key={f.title}
                  className={`p-6 rounded-xl border flex flex-col ${
                    f.big
                      ? 'sm:col-span-2 relative overflow-hidden border-transparent text-white'
                      : 'bg-white/[0.06] border-white/10 hover:bg-white/10 hover:border-coral/40 backdrop-blur-sm'
                  }`}
                  style={f.big ? { background: 'linear-gradient(135deg, #2E4A87 0%, #3D6BB3 55%, #F5A623 140%)' } : undefined}
                >
                  {f.big && (
                    <ScanIcon
                      width={150}
                      height={150}
                      className="absolute -right-6 -bottom-6 text-white/[0.12] pointer-events-none"
                    />
                  )}
                  <span
                    className={`relative inline-flex items-center justify-center w-10 h-10 rounded-lg [transform:translateZ(20px)] ${
                      f.big
                        ? 'bg-coral text-ink'
                        : accent === 'coral'
                        ? 'bg-coral/20 text-coral'
                        : accent === 'teal'
                        ? 'bg-teal/20 text-teal'
                        : 'bg-review/25 text-[#8FB4E3]'
                    }`}
                  >
                    <f.icon width={20} height={20} />
                  </span>
                  <div className="relative [transform:translateZ(14px)] mt-4">
                    <h3 className={`font-display font-semibold text-white ${f.big ? 'text-xl' : ''}`}>
                      {f.title}
                    </h3>
                    <p className={`text-sm mt-1.5 leading-relaxed ${f.big ? 'text-white/85' : 'text-white/60'}`}>
                      {f.desc}
                    </p>
                  </div>
                </TiltCard>
              )
            })}
          </div>
        </div>
      </section>

      {/* How it works — connected timeline, full-width tinted band */}
      <section id="how-it-works" className="relative overflow-hidden bg-gradient-to-br from-[#FDF3E2] to-paper">
        <div
          className="absolute right-0 top-0 w-80 h-80 rounded-full bg-teal/15 blur-3xl pointer-events-none"
          aria-hidden="true"
        />
        <div className="relative max-w-5xl mx-auto px-6 py-16 sm:py-24">
          <span className="text-amberDeep font-mono text-xs tracking-[0.2em] uppercase">Process</span>
          <h2 className="font-display text-2xl sm:text-4xl font-semibold text-ink mt-3 mb-14">How it works</h2>

          <div className="relative">
            <div className="hidden sm:block absolute top-6 left-0 right-0 h-px bg-coral/30" />
            <div className="grid sm:grid-cols-3 gap-10 sm:gap-6">
              {STEPS.map((s, i) => (
                <div key={s.step} className={i % 2 === 1 ? 'sm:mt-10' : ''}>
                  <span className="ticket-plate relative z-10">{s.step}</span>
                  <h3 className="font-display font-semibold text-ink text-xl mt-4">{s.title}</h3>
                  <p className="text-muted text-sm mt-2 leading-relaxed max-w-[22ch]">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA — split, not a centered banner */}
      <section className="relative bg-ink py-16 sm:py-20 px-6 overflow-hidden">
        <div
          className="absolute -right-24 -top-24 w-72 h-72 rounded-full bg-coral/20 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative max-w-5xl mx-auto grid sm:grid-cols-[1.3fr_1fr] gap-8 items-center">
          <h2 className="font-display text-2xl sm:text-4xl font-semibold text-white leading-tight">
            Seen a civic issue today?
          </h2>
          <div className="sm:text-right">
            <p className="text-white/60 mb-4">File it in under a minute — CivixBot takes it from there.</p>
            <Link
              to={primaryCta}
              className="focus-ring btn-3d inline-block bg-coral text-ink font-medium px-7 py-3 rounded-md hover:bg-coralBright transition-colors"
            >
              Report a Problem →
            </Link>
          </div>
        </div>
      </section>

      <footer className="flex flex-col sm:flex-row items-center justify-between gap-2 max-w-6xl mx-auto text-muted text-xs px-6 py-6">
        <span>Pranveer Singh Institute of Technology</span>
        <span className="font-mono">CivixBot © 2026</span>
      </footer>
    </div>
  )
}
