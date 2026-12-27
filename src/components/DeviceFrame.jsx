// Wraps the whole app so a desktop browser shows it as a phone mockup
// instead of the UI stretching full width. On an actual phone (viewport
// under the sm breakpoint) this renders children directly, full-bleed,
// exactly as before.
export default function DeviceFrame({ children }) {
  return (
    <div className="sm:flex sm:min-h-dvh sm:items-center sm:justify-center sm:bg-[#e3e6e8] sm:p-10">
      <div
        className="sm:relative sm:h-[844px] sm:w-[390px] sm:overflow-y-auto sm:overflow-x-hidden sm:rounded-[2.75rem] sm:border-[10px] sm:border-[#111] sm:bg-stone sm:shadow-[0_30px_60px_-15px_rgba(0,0,0,0.35)] sm:[transform:translateZ(0)]"
      >
        {children}
      </div>
    </div>
  )
}
