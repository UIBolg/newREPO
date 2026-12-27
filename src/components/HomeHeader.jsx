import { Link } from 'react-router-dom'
import NotifBell from './NotifBell'

export default function HomeHeader({ onFindClick }) {
  return (
    <header
      className="sticky top-0 z-10 flex items-center gap-3 bg-stone/80 px-4 pb-3.5 shadow-[0_1px_10px_rgba(20,23,28,0.05)] backdrop-blur-md"
      style={{ paddingTop: 'max(env(safe-area-inset-top), 14px)' }}
    >
      <Link
        to="/profile"
        aria-label="Account"
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-tile font-heading text-base font-medium text-tile-fg transition-opacity active:opacity-80"
      >
        J
      </Link>

      <Link
        to="/charge"
        className="flex min-w-0 flex-1 items-center gap-1 text-graphite transition-colors active:text-ink"
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="shrink-0">
          <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Z" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="12" cy="9.5" r="2.5" />
        </svg>
        <span className="truncate font-heading text-xs font-medium">Portland, OR</span>
      </Link>

      <button
        type="button"
        onClick={onFindClick}
        aria-label="Find a station"
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line text-ink transition-colors active:bg-brand-tint/40"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
          <circle cx="11" cy="11" r="7" />
          <path d="m21 21-3.8-3.8" strokeLinecap="round" />
        </svg>
      </button>

      <NotifBell />
    </header>
  )
}
