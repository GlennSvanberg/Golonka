import { useEffect, useState } from 'react'
import { ingredientIds, stepIds, type Portions } from '../data/recipe'
import { useKitchenTimers } from '../hooks/useKitchenTimers'
import { usePersistentChecks } from '../hooks/usePersistentChecks'
import { useWakeLock } from '../hooks/useWakeLock'
import { ActionBar } from './ActionBar'
import { Hero } from './Hero'
import { Ingredients } from './Ingredients'
import { Steps } from './Steps'
import { TimerDock } from './TimerDock'

const PORTION_KEY = 'golonka.portions'

export function RecipePage() {
  const [portions, setPortions] = useState<Portions>(1)
  const ingredients = usePersistentChecks('golonka.ingredients', ingredientIds)
  const steps = usePersistentChecks('golonka.steps', stepIds)
  const timers = useKitchenTimers()
  const wakeLock = useWakeLock()

  useEffect(() => {
    const stored = window.localStorage.getItem(PORTION_KEY)
    if (stored === '2') setPortions(2)
  }, [])

  function updatePortions(next: Portions) {
    setPortions(next)
    window.localStorage.setItem(PORTION_KEY, String(next))
  }

  return (
    <div className="min-h-screen pb-28">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-5 px-4 py-4 sm:px-6 sm:py-8">
        <Hero />
        <ActionBar
          portions={portions}
          onPortionsChange={updatePortions}
          wakeEnabled={wakeLock.enabled}
          wakeSupported={wakeLock.supported}
          onToggleWake={wakeLock.toggle}
        />
        {wakeLock.message ? (
          <p className="rounded-2xl border border-hairline bg-card px-4 py-3 text-sm text-muted">
            {wakeLock.message}
          </p>
        ) : null}
        {timers.banner ? (
          <div className="flex items-center justify-between gap-3 rounded-2xl border border-hairline bg-[#f3eee6] px-4 py-3">
            <p className="text-sm font-semibold text-crust">{timers.banner}</p>
            <button
              type="button"
              onClick={timers.dismissBanner}
              className="min-h-11 rounded-full border border-hairline bg-card px-4 text-sm font-semibold"
            >
              Stäng
            </button>
          </div>
        ) : null}

        <div className="grid gap-6 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)]">
          <Ingredients
            portions={portions}
            checked={ingredients.checked}
            completedCount={ingredients.completedCount}
            totalCount={ingredientIds.length}
            onToggle={ingredients.toggle}
            onReset={ingredients.reset}
          />
          <Steps
            checked={steps.checked}
            onToggle={steps.toggle}
            timers={timers.timers}
            onPreset={timers.setDuration}
            onStart={timers.start}
            onPause={timers.pause}
            onReset={timers.reset}
          />
        </div>
      </div>
      <TimerDock timers={timers.activeTimers} />
    </div>
  )
}
