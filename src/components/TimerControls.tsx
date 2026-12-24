import { Pause, Play, RotateCcw } from 'lucide-react'
import type { KitchenTimer, TimerId } from '../hooks/useKitchenTimers'
import { formatClockLabel, formatDuration } from '../lib/format'

type Preset = {
  label: string
  durationMs: number
}

type TimerControlsProps = {
  timer: KitchenTimer
  presets?: Preset[]
  onPreset: (id: TimerId, durationMs: number) => void
  onStart: (id: TimerId) => void
  onPause: (id: TimerId) => void
  onReset: (id: TimerId) => void
}

export function TimerControls({
  timer,
  presets,
  onPreset,
  onStart,
  onPause,
  onReset,
}: TimerControlsProps) {
  return (
    <div className="rounded-2xl border border-hairline bg-parchment p-3">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-ink">{timer.label}</p>
          <p className="mt-1 font-display text-2xl font-semibold text-amber tabular-nums">
            {formatDuration(timer.remainingMs)}
          </p>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => (timer.running ? onPause(timer.id) : onStart(timer.id))}
            className="inline-flex size-11 items-center justify-center rounded-full bg-amber text-[#faf6f0]"
            aria-label={timer.running ? `Pausa ${timer.label}` : `Starta ${timer.label}`}
          >
            {timer.running ? <Pause className="size-4" /> : <Play className="size-4" />}
          </button>
          <button
            type="button"
            onClick={() => onReset(timer.id)}
            className="inline-flex size-11 items-center justify-center rounded-full border border-hairline bg-card text-ink"
            aria-label={`Återställ ${timer.label}`}
          >
            <RotateCcw className="size-4" />
          </button>
        </div>
      </div>
      {presets && presets.length > 0 ? (
        <div className="mt-3 flex flex-wrap gap-2">
          {presets.map((preset) => (
            <button
              key={preset.label}
              type="button"
              disabled={timer.running}
              onClick={() => onPreset(timer.id, preset.durationMs)}
              className={`min-h-11 rounded-full border px-3 text-sm font-semibold tabular-nums ${
                timer.durationMs === preset.durationMs
                  ? 'border-amber bg-amber text-[#faf6f0]'
                  : 'border-hairline bg-card text-ink'
              } disabled:opacity-50`}
            >
              {preset.label || formatClockLabel(preset.durationMs)}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  )
}
