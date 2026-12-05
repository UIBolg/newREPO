// Side-view car + charging pillar, shown on a fixed dark card (like the
// battery gauge tile) so it reads the same whether the app is in light or
// dark mode. When `connected` is true the cable reaches the car's port and
// animated dots flow along it; otherwise the cable hangs short of the car
// to read as "not yet plugged in".
export default function CarChargingIllustration({ connected = false, charging = false }) {
  const portX = 150
  const portY = 132

  const cablePath = connected
    ? `M78 96 C 54 128, 98 152, ${portX} ${portY}`
    : 'M78 96 C 66 112, 78 126, 92 130'

  return (
    <div className="rounded-card bg-tile px-6 py-10">
      <svg viewBox="0 0 320 200" className="mx-auto w-full max-w-[280px]" role="img" aria-label={connected ? 'Charger connected to car' : 'Charger not yet connected'}>
        {/* ground shadow */}
        <ellipse cx="200" cy="168" rx="108" ry="8" fill="white" opacity="0.08" />

        {/* charging pillar */}
        <rect x="50" y="70" width="28" height="90" rx="10" className="fill-tile-fg" />
        <rect x="58" y="84" width="12" height="16" rx="3" className={connected ? 'fill-brand' : 'fill-tile-fg'} fillOpacity={connected ? 1 : 0.35} />
        {charging && (
          <rect x="58" y="84" width="12" height="16" rx="3" className="fill-brand">
            <animate attributeName="opacity" values="1;0.35;1" dur="1.4s" repeatCount="indefinite" />
          </rect>
        )}

        {/* cable */}
        <path d={cablePath} fill="none" className="stroke-brand" strokeWidth="5" strokeLinecap="round" />
        {connected && charging && (
          <>
            <circle r="4" className="fill-brand">
              <animateMotion dur="1.6s" repeatCount="indefinite" path={cablePath} begin="0s" />
            </circle>
            <circle r="4" className="fill-brand">
              <animateMotion dur="1.6s" repeatCount="indefinite" path={cablePath} begin="0.55s" />
            </circle>
            <circle r="4" className="fill-brand">
              <animateMotion dur="1.6s" repeatCount="indefinite" path={cablePath} begin="1.1s" />
            </circle>
          </>
        )}

        {/* car body — rounded hatchback-style EV silhouette */}
        <path
          d="M114 150c-9 0-16-7-16-15 0-17 14-31 31-31h16c8-17 28-30 51-30 27 0 50 15 58 36h20c11 0 20 9 20 20v4c0 9-7 16-16 16Z"
          className="fill-tile-fg"
        />
        <path
          d="M164 76c10-9 24-15 39-15 17 0 32 9 39 23h-66Z"
          className="fill-tile-fg"
          opacity="0.18"
        />
        <circle cx="158" cy="150" r="14" fill="white" opacity="0.22" />
        <circle cx="158" cy="150" r="6" fill="white" opacity="0.4" />
        <circle cx="262" cy="150" r="14" fill="white" opacity="0.22" />
        <circle cx="262" cy="150" r="6" fill="white" opacity="0.4" />

        {/* charging port */}
        <circle cx={portX} cy={portY} r="7" className={connected ? 'fill-brand' : 'fill-tile-fg'} fillOpacity={connected ? 1 : 0.35} />

        {/* floating bolt accent, upper right */}
        <path d="M284 38 l-11 19h8l-11 19 21-20h-9Z" className="fill-brand" opacity={charging ? undefined : 0.5}>
          {charging && <animate attributeName="opacity" values="0.4;1;0.4" dur="1.4s" repeatCount="indefinite" />}
        </path>
      </svg>
    </div>
  )
}
