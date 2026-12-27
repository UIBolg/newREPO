const DAYS = ['M', 'T', 'W', 'T', 'F', 'S', 'S']

export default function WeeklySparkline({ values }) {
  const max = Math.max(...values, 1)
  const today = values.length - 1

  return (
    <div className="flex items-end justify-between gap-2">
      {values.map((v, i) => {
        const heightPct = Math.max((v / max) * 100, v > 0 ? 8 : 3)
        const isToday = i === today
        return (
          <div key={i} className="flex flex-1 flex-col items-center gap-1.5">
            <div className="flex h-16 w-full items-end justify-center">
              <div
                className={`w-full max-w-5 rounded-full transition-all duration-700 ${isToday ? 'bg-brand' : 'bg-brand/25'}`}
                style={{ height: `${heightPct}%` }}
              />
            </div>
            <span className={`font-heading text-[10px] ${isToday ? 'font-semibold text-ink' : 'text-mist'}`}>{DAYS[i]}</span>
          </div>
        )
      })}
    </div>
  )
}
