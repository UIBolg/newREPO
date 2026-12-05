import { useState } from 'react'
import TopBar from '../components/TopBar'
import { useTheme } from '../context/ThemeContext'

const initialRows = [
  { id: 'charging', label: 'Charging complete', desc: 'When a charging session finishes', on: true },
  { id: 'slot', label: 'Slot available', desc: 'When a connector opens up nearby', on: true },
]

export default function Settings() {
  const [rows, setRows] = useState(initialRows)
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === 'dark'

  return (
    <div className="min-h-dvh bg-stone pb-10">
      <TopBar title="Settings" back />
      <main className="mx-auto max-w-md px-4 pt-3">
        <h2 className="font-heading text-xs font-normal uppercase tracking-[0.08em] text-mist">Appearance</h2>
        <div className="mt-2 overflow-hidden rounded-card border border-line bg-surface">
          <button
            type="button"
            role="switch"
            aria-checked={isDark}
            onClick={toggleTheme}
            className="flex w-full items-center justify-between px-4 py-4 text-left active:bg-brand-tint/30"
          >
            <span>
              <span className="block font-normal text-ink">Dark mode</span>
              <span className="block text-sm text-graphite">{isDark ? 'On — easier on the eyes at night' : 'Off — using the light theme'}</span>
            </span>
            <span className={`relative h-6 w-10 shrink-0 rounded-pill transition-colors ${isDark ? 'bg-brand' : 'bg-line'}`}>
              <span className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow transition-transform ${isDark ? 'translate-x-[18px]' : 'translate-x-0.5'}`} />
            </span>
          </button>
        </div>

        <h2 className="mt-6 font-heading text-xs font-normal uppercase tracking-[0.08em] text-mist">Notifications</h2>
        <div className="mt-2 divide-y divide-line overflow-hidden rounded-card border border-line bg-surface">
          {rows.map((r) => (
            <button
              key={r.id}
              type="button"
              role="switch"
              aria-checked={r.on}
              onClick={() => setRows((rs) => rs.map((x) => (x.id === r.id ? { ...x, on: !x.on } : x)))}
              className="flex w-full items-center justify-between px-4 py-4 text-left active:bg-brand-tint/30"
            >
              <span>
                <span className="block font-normal text-ink">{r.label}</span>
                <span className="block text-sm text-graphite">{r.desc}</span>
              </span>
              <span className={`relative h-6 w-10 shrink-0 rounded-pill transition-colors ${r.on ? 'bg-brand' : 'bg-line'}`}>
                <span className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow transition-transform ${r.on ? 'translate-x-[18px]' : 'translate-x-0.5'}`} />
              </span>
            </button>
          ))}
        </div>
      </main>
    </div>
  )
}
