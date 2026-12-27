import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import HomeHeader from '../components/HomeHeader'
import BottomNav from '../components/BottomNav'
import WeeklySparkline from '../components/WeeklySparkline'
import { vehicle, stations, chargingSuggestion, weeklyStats, tripPresets } from '../data/mock'

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.06, delayChildren: 0.05 } },
}
const item = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0, transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] } },
}

function greeting() {
  const h = new Date().getHours()
  if (h < 5) return 'Still up'
  if (h < 12) return 'Good morning'
  if (h < 18) return 'Good afternoon'
  return 'Good evening'
}

const RING_RADIUS = 52
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS

const AVG_MPH = 45 // used only to turn remaining range into a rough drive-time estimate

function driveTimeLabel(rangeMi) {
  const totalMin = Math.round((rangeMi / AVG_MPH) * 60)
  const h = Math.floor(totalMin / 60)
  const m = String(totalMin % 60).padStart(2, '0')
  return `${h}h ${m}m`
}

function tripState(distanceMi, rangeMi) {
  if (distanceMi > rangeMi) return 'danger'
  if (rangeMi - distanceMi < 40) return 'warning'
  return 'success'
}

const tripCopy = {
  success: { label: 'Easy trip', detail: (margin) => `${margin} mi to spare when you arrive.` },
  warning: { label: 'Cutting it close', detail: (margin) => `Only ${margin} mi to spare — charge first if you can.` },
  danger: { label: "You won't make it", detail: (short) => `${short} mi short — charge before you leave.` },
}

export default function Home() {
  const nearest = stations[0]
  const [selectedTripId, setSelectedTripId] = useState(tripPresets[0].id)
  const tripSectionRef = useRef(null)

  const selectedTrip = tripPresets.find((t) => t.id === selectedTripId)
  const state = tripState(selectedTrip.distanceMi, vehicle.rangeMi)
  const margin = Math.abs(vehicle.rangeMi - selectedTrip.distanceMi)

  const scrollToTrip = () => {
    tripSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="min-h-dvh bg-stone pb-24">
      <HomeHeader onFindClick={scrollToTrip} />
      <motion.main variants={container} initial="hidden" animate="show" className="mx-auto max-w-md px-4 pt-4">
 <motion.p variants={item} className="font-heading text-lg font-normal text-ink">
          {greeting()}, Jordan
        </motion.p>
        <motion.p variants={item} className="font-heading text-sm font-medium text-brand-mid">
          {new Date().toLocaleDateString('en-GB', { weekday: 'long' })}, {new Date().getDate()} {new Date().toLocaleDateString('en-GB', { month: 'long' })}
        </motion.p>

        <motion.div
          variants={item}
          className="mt-4 flex items-center gap-3 rounded-card border border-dashed border-brand/40 bg-brand-tint/40 px-4 py-3.5"
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-tint text-brand-mid">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
              <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <div className="min-w-0 flex-1">
            <p className="font-heading text-sm font-medium text-ink">Charge tonight for the best rate</p>
            <p className="mt-0.5 truncate text-xs text-graphite">
              {chargingSuggestion.windowLabel} · ${chargingSuggestion.rateKwh.toFixed(2)}/kWh, {chargingSuggestion.savingsPct}% cheaper than now
            </p>
          </div>
        </motion.div>

        <motion.section variants={item} className="mt-4 grid grid-cols-2 gap-3">
          <div className="relative overflow-hidden rounded-card bg-tile p-4 text-tile-fg">
            <div className="pointer-events-none absolute -right-6 -top-8 h-28 w-28 rounded-full bg-brand/20 blur-3xl" />

            <div className="relative flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-brand/15 text-brand">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                  <rect x="2" y="7" width="18" height="10" rx="2.5" />
                  <path d="M22 10v4" strokeLinecap="round" />
                </svg>
              </span>
              <span className="font-heading text-sm font-medium">Battery</span>
            </div>

            <div className="relative mx-auto mt-4 flex h-32 w-32 items-center justify-center">
              <svg width="128" height="128" viewBox="0 0 128 128" className="-rotate-90">
                <circle cx="64" cy="64" r={RING_RADIUS} fill="none" stroke="white" strokeOpacity="0.1" strokeWidth="10" />
                <circle
                  cx="64"
                  cy="64"
                  r={RING_RADIUS}
                  fill="none"
                  stroke="url(#batteryRingGradient)"
                  strokeWidth="10"
                  strokeLinecap="round"
                  strokeDasharray={RING_CIRCUMFERENCE}
                  strokeDashoffset={RING_CIRCUMFERENCE * (1 - vehicle.batteryPct / 100)}
                  className="transition-all duration-700"
                />
                <defs>
                  <linearGradient id="batteryRingGradient" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="var(--color-brand-light)" />
                    <stop offset="100%" stopColor="var(--color-brand)" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute flex flex-col items-center">
                <span className="font-mono text-3xl font-bold leading-none tabular">
                  {vehicle.batteryPct}
                  <span className="text-base text-tile-fg/50">%</span>
                </span>
              </div>
            </div>
          </div>

          <div className="rounded-card bg-surface p-4">
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-brand-tint text-brand-mid">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 7v5l3.5 2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <span className="font-heading text-sm font-medium text-ink">Remaining</span>
            </div>

            <div className="mt-4 flex flex-col items-start gap-2">
              <span className="font-mono text-2xl font-bold tabular text-ink">{vehicle.rangeMi} mi</span>
              <span className="rounded-pill border border-brand/30 bg-brand-tint px-3.5 py-1.5 font-mono text-sm font-medium text-brand-mid">
                {driveTimeLabel(vehicle.rangeMi)}
              </span>
              <p className="text-sm text-graphite">Remaining distance and time</p>
            </div>
          </div>
        </motion.section>

        <motion.section ref={tripSectionRef} variants={item} className="mt-7 scroll-mt-20">
          <h2 className="font-heading text-base font-normal text-ink">Can I make it?</h2>
          <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
            {tripPresets.map((trip) => {
              const active = trip.id === selectedTripId
              return (
                <button
                  key={trip.id}
                  type="button"
                  onClick={() => setSelectedTripId(trip.id)}
                  className={`flex min-h-11 shrink-0 items-center whitespace-nowrap rounded-pill border px-3.5 font-heading text-xs font-medium transition-colors ${
                    active ? 'border-brand bg-brand text-ink' : 'border-line bg-surface text-graphite active:bg-brand-tint/30'
                  }`}
                >
                  {trip.label} · {trip.distanceMi} mi
                </button>
              )
            })}
          </div>

          <div
            className={`mt-3 flex items-center gap-3 rounded-card border p-4 ${
              state === 'success'
                ? 'border-success/30 bg-success-tint'
                : state === 'warning'
                  ? 'border-warning/30 bg-warning-tint'
                  : 'border-danger/30 bg-danger-tint'
            }`}
          >
            <span
              aria-hidden="true"
              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
                state === 'success' ? 'text-success' : state === 'warning' ? 'text-warning' : 'text-danger'
              }`}
            >
              {state === 'success' && (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                  <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
              {state === 'warning' && (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                  <path d="M12 9v4" strokeLinecap="round" />
                  <path d="M10.3 4.4 2.9 17a1.6 1.6 0 0 0 1.4 2.4h15.4a1.6 1.6 0 0 0 1.4-2.4L13.7 4.4a1.6 1.6 0 0 0-2.8 0Z" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M12 16.2v.1" strokeLinecap="round" />
                </svg>
              )}
              {state === 'danger' && (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                  <path d="M6 6l12 12M18 6 6 18" strokeLinecap="round" />
                </svg>
              )}
            </span>
            <div className="min-w-0 flex-1">
              <p className="font-heading text-sm font-medium text-ink">{tripCopy[state].label}</p>
              <p className="mt-0.5 text-xs text-graphite">{tripCopy[state].detail(margin)}</p>
            </div>
            {state !== 'success' && (
              <Link to="/charge" className="shrink-0 font-heading text-xs font-medium text-brand-mid">
                Find a charger ›
              </Link>
            )}
          </div>
        </motion.section>

        <motion.section variants={item} className="mt-7">
          <h2 className="font-heading text-base font-normal text-ink">This week</h2>
          <div className="mt-3 rounded-card bg-surface p-4">
            <div className="flex items-center justify-between gap-2">
              <div>
                <p className="font-mono text-xl font-bold tabular text-ink">{weeklyStats.kwh} kWh</p>
                <p className="text-xs text-graphite">energy</p>
              </div>
              <div>
                <p className="font-mono text-xl font-bold tabular text-brand-mid">${weeklyStats.cost.toFixed(2)}</p>
                <p className="text-xs text-graphite">spent</p>
              </div>
              <div>
                <p className="font-mono text-xl font-bold tabular text-ink">{weeklyStats.sessions}</p>
                <p className="text-xs text-graphite">sessions</p>
              </div>
            </div>
            <div className="mt-4">
              <WeeklySparkline values={weeklyStats.dailyKwh} />
            </div>
          </div>
        </motion.section>

        <motion.section variants={item} className="mt-7">
          <div className="flex items-baseline justify-between">
 <h2 className="font-heading text-base font-normal text-ink">Nearest charger</h2>
 <Link to="/charge" className="font-heading text-xs font-normal text-brand-mid">
              See map
            </Link>
          </div>
          <Link
            to={`/charge/${nearest.id}`}
            className="mt-3 flex items-center gap-3 rounded-card bg-surface p-4 transition-colors active:bg-brand-tint/40"
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-tint text-brand-mid">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M13 3 5 14h6l-1 7 8-11h-6l1-7Z" /></svg>
            </span>
            <span className="flex-1">
              <span className="block font-medium text-ink">{nearest.name}</span>
              <span className="block text-sm text-graphite">{nearest.distanceMi} mi · {nearest.total - nearest.occupied} of {nearest.total} free</span>
            </span>
            <span className="text-mist">›</span>
          </Link>
        </motion.section>
      </motion.main>
      <BottomNav />
    </div>
  )
}
