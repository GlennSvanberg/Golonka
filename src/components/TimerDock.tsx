import type { KitchenTimer } from '../hooks/useKitchenTimers'
import { formatDuration } from '../lib/format'

export function TimerDock({ timers }: { timers: KitchenTimer[] }) {
  if (timers.length === 0) return null

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-30 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
      <div className="pointer-events-auto mx-auto flex max-w-3xl gap-2 overflow-x-auto rounded-full border border-hairline bg-[#1f1712] px-3 py-2 shadow-[0_16px_40px_rgba(31,23,18,0.28)]">
        {timers.map((timer) => (
          <div
            key={timer.id}
            className="flex min-h-11 shrink-0 items-center gap-2 rounded-full bg-white/10 px-3 text-sm text-[#faf6f0]"
          >
            <span className="max-w-[9.5rem] truncate font-medium">
              {timer.label}
            </span>
            <span className="font-semibold tabular-nums">
              {formatDuration(timer.remainingMs)}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
