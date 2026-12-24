import { BookOpen, ListChecks, SunMedium } from 'lucide-react'
import type { Portions } from '../data/recipe'

type ActionBarProps = {
  portions: Portions
  onPortionsChange: (portions: Portions) => void
  wakeEnabled: boolean
  wakeSupported: boolean
  onToggleWake: () => void
}

export function ActionBar({
  portions,
  onPortionsChange,
  wakeEnabled,
  wakeSupported,
  onToggleWake,
}: ActionBarProps) {
  return (
    <div className="sticky top-0 z-20 -mx-4 border-y border-hairline bg-parchment px-4 py-3 sm:mx-0 sm:rounded-2xl sm:border">
      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between gap-3">
          <p className="text-sm font-semibold text-ink">Portioner</p>
          <div className="grid grid-cols-2 rounded-full border border-hairline bg-card p-1">
            {([1, 2] as const).map((value) => (
              <button
                key={value}
                type="button"
                onClick={() => onPortionsChange(value)}
                className={`min-h-11 min-w-[5.5rem] rounded-full px-4 text-sm font-semibold ${
                  portions === value
                    ? 'bg-amber text-[#faf6f0]'
                    : 'text-ink'
                }`}
              >
                {value} lägg
              </button>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-3 gap-2">
          <a
            href="#ingredienser"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-2xl border border-hairline bg-card px-2 text-sm font-semibold text-ink"
          >
            <ListChecks className="size-4" />
            Ingredienser
          </a>
          <a
            href="#tillagning"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-2xl border border-hairline bg-card px-2 text-sm font-semibold text-ink"
          >
            <BookOpen className="size-4" />
            Steg
          </a>
          <button
            type="button"
            onClick={onToggleWake}
            className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-2xl border px-2 text-sm font-semibold ${
              wakeEnabled
                ? 'border-sage bg-sage text-[#faf6f0]'
                : 'border-hairline bg-card text-ink'
            }`}
            aria-pressed={wakeEnabled}
            title={
              wakeSupported
                ? 'Håll skärmen vaken'
                : 'Skärmlås saknas i den här webbläsaren'
            }
          >
            <SunMedium className="size-4" />
            Vaken
          </button>
        </div>
      </div>
    </div>
  )
}
