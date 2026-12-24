import { Check } from 'lucide-react'
import { stages } from '../data/recipe'
import type { KitchenTimer, TimerId } from '../hooks/useKitchenTimers'
import { TimerControls } from './TimerControls'

type StepsProps = {
  checked: Record<string, boolean>
  onToggle: (id: string) => void
  timers: KitchenTimer[]
  onPreset: (id: TimerId, durationMs: number) => void
  onStart: (id: TimerId) => void
  onPause: (id: TimerId) => void
  onReset: (id: TimerId) => void
}

function timerById(timers: KitchenTimer[], id: TimerId) {
  const timer = timers.find((item) => item.id === id)
  if (!timer) {
    throw new Error(`Missing timer ${id}`)
  }
  return timer
}

export function Steps({
  checked,
  onToggle,
  timers,
  onPreset,
  onStart,
  onPause,
  onReset,
}: StepsProps) {
  return (
    <section id="tillagning" className="scroll-mt-44">
      <h2 className="mb-4 font-display text-3xl font-semibold text-ink">
        Tillagning
      </h2>
      <div className="space-y-5">
        {stages.map((stage) => (
          <article
            key={stage.id}
            className="rounded-[24px] border border-hairline bg-card p-4 shadow-[0_10px_30px_rgba(31,23,18,0.04)]"
          >
            <div className="mb-4">
              <h3 className="font-display text-2xl font-semibold text-ink">
                {stage.title}
              </h3>
              <p className="mt-1 text-sm text-muted">{stage.duration}</p>
            </div>

            {stage.id === 'steg-1' ? (
              <div className="mb-4">
                <TimerControls
                  timer={timerById(timers, 'boil')}
                  presets={[
                    { label: '2 h 30 min', durationMs: 150 * 60 * 1000 },
                    { label: '3 h 00 min', durationMs: 180 * 60 * 1000 },
                  ]}
                  onPreset={onPreset}
                  onStart={onStart}
                  onPause={onPause}
                  onReset={onReset}
                />
              </div>
            ) : null}

            {stage.id === 'steg-2' ? (
              <div className="mb-4 space-y-3">
                <TimerControls
                  timer={timerById(timers, 'oven')}
                  presets={[
                    { label: '25 min', durationMs: 25 * 60 * 1000 },
                    { label: '30 min', durationMs: 30 * 60 * 1000 },
                  ]}
                  onPreset={onPreset}
                  onStart={onStart}
                  onPause={onPause}
                  onReset={onReset}
                />
                <TimerControls
                  timer={timerById(timers, 'baste')}
                  onPreset={onPreset}
                  onStart={onStart}
                  onPause={onPause}
                  onReset={onReset}
                />
                <TimerControls
                  timer={timerById(timers, 'grill')}
                  onPreset={onPreset}
                  onStart={onStart}
                  onPause={onPause}
                  onReset={onReset}
                />
              </div>
            ) : null}

            {stage.id === 'steg-3' ? (
              <div className="mb-4">
                <TimerControls
                  timer={timerById(timers, 'cabbage')}
                  presets={[
                    { label: '15 min', durationMs: 15 * 60 * 1000 },
                    { label: '20 min', durationMs: 20 * 60 * 1000 },
                  ]}
                  onPreset={onPreset}
                  onStart={onStart}
                  onPause={onPause}
                  onReset={onReset}
                />
              </div>
            ) : null}

            <ol className="space-y-2">
              {stage.steps.map((step, index) => {
                const isChecked = Boolean(checked[step.id])
                return (
                  <li key={step.id}>
                    <button
                      type="button"
                      onClick={() => onToggle(step.id)}
                      className={`flex min-h-12 w-full items-start gap-3 rounded-2xl border px-3 py-3 text-left transition-opacity ${
                        isChecked
                          ? 'border-hairline bg-[#f3eee6] opacity-55'
                          : 'border-hairline bg-parchment opacity-100'
                      }`}
                    >
                      <span
                        className={`mt-0.5 inline-flex size-7 shrink-0 items-center justify-center rounded-full text-xs font-bold tabular-nums ${
                          isChecked
                            ? 'bg-sage text-[#faf6f0]'
                            : 'bg-amber text-[#faf6f0]'
                        }`}
                      >
                        {isChecked ? <Check className="size-3.5" /> : index + 1}
                      </span>
                      <span>
                        <span className="block text-[15px] font-semibold text-ink">
                          {step.title}
                        </span>
                        <span className="mt-1 block text-sm leading-relaxed text-muted">
                          {step.body}
                        </span>
                      </span>
                    </button>
                  </li>
                )
              })}
            </ol>
          </article>
        ))}
      </div>
    </section>
  )
}
