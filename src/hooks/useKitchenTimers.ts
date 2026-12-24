import { useEffect, useMemo, useRef, useState } from 'react'
import { playKitchenChime, vibrateIfSupported } from '../lib/chime'

export type TimerId = 'boil' | 'oven' | 'baste' | 'grill' | 'cabbage'

export type KitchenTimer = {
  id: TimerId
  label: string
  durationMs: number
  remainingMs: number
  endsAt: number | null
  running: boolean
  repeating: boolean
  completed: boolean
}

const INITIAL_TIMERS: KitchenTimer[] = [
  {
    id: 'boil',
    label: 'Koka fläsklägget',
    durationMs: 150 * 60 * 1000,
    remainingMs: 150 * 60 * 1000,
    endsAt: null,
    running: false,
    repeating: false,
    completed: false,
  },
  {
    id: 'oven',
    label: 'Ugnsbakning',
    durationMs: 25 * 60 * 1000,
    remainingMs: 25 * 60 * 1000,
    endsAt: null,
    running: false,
    repeating: false,
    completed: false,
  },
  {
    id: 'baste',
    label: 'Ösning-påminnelse',
    durationMs: 7.5 * 60 * 1000,
    remainingMs: 7.5 * 60 * 1000,
    endsAt: null,
    running: false,
    repeating: true,
    completed: false,
  },
  {
    id: 'grill',
    label: 'Valfri grillfinish',
    durationMs: 2.5 * 60 * 1000,
    remainingMs: 2.5 * 60 * 1000,
    endsAt: null,
    running: false,
    repeating: false,
    completed: false,
  },
  {
    id: 'cabbage',
    label: 'Varm surkål',
    durationMs: 15 * 60 * 1000,
    remainingMs: 15 * 60 * 1000,
    endsAt: null,
    running: false,
    repeating: false,
    completed: false,
  },
]

export function useKitchenTimers() {
  const [timers, setTimers] = useState<KitchenTimer[]>(INITIAL_TIMERS)
  const [now, setNow] = useState(() => Date.now())
  const [banner, setBanner] = useState<string | null>(null)
  const completedIds = useRef(new Set<TimerId>())

  const anyRunning = timers.some((timer) => timer.running)

  useEffect(() => {
    if (!anyRunning) return
    const interval = window.setInterval(() => setNow(Date.now()), 250)
    return () => window.clearInterval(interval)
  }, [anyRunning])

  useEffect(() => {
    const finished = timers.filter(
      (timer) => timer.running && timer.endsAt != null && timer.endsAt <= now,
    )

    if (finished.length === 0) {
      setTimers((current) => {
        let changed = false
        const next = current.map((timer) => {
          if (!timer.running || timer.endsAt == null) return timer
          const remainingMs = Math.max(0, timer.endsAt - now)
          if (remainingMs === timer.remainingMs) return timer
          changed = true
          return { ...timer, remainingMs }
        })
        return changed ? next : current
      })
      return
    }

    for (const timer of finished) {
      if (!completedIds.current.has(timer.id) || timer.repeating) {
        playKitchenChime()
        vibrateIfSupported()
        setBanner(
          timer.repeating
            ? `${timer.label}: dags att ösa köttet.`
            : `${timer.label} är klar.`,
        )
      }
      if (!timer.repeating) {
        completedIds.current.add(timer.id)
      }
    }

    setTimers((current) =>
      current.map((timer) => {
        if (!timer.running || timer.endsAt == null) return timer
        if (timer.endsAt > now) {
          return { ...timer, remainingMs: Math.max(0, timer.endsAt - now) }
        }
        if (timer.repeating) {
          return {
            ...timer,
            remainingMs: timer.durationMs,
            endsAt: now + timer.durationMs,
            running: true,
            completed: false,
          }
        }
        return {
          ...timer,
          remainingMs: 0,
          endsAt: null,
          running: false,
          completed: true,
        }
      }),
    )
  }, [now, timers])

  const liveTimers = useMemo(
    () =>
      timers.map((timer) => {
        if (!timer.running || timer.endsAt == null) return timer
        return { ...timer, remainingMs: Math.max(0, timer.endsAt - now) }
      }),
    [now, timers],
  )

  function setDuration(id: TimerId, durationMs: number) {
    setTimers((current) =>
      current.map((timer) =>
        timer.id === id && !timer.running
          ? {
              ...timer,
              durationMs,
              remainingMs: durationMs,
              completed: false,
            }
          : timer,
      ),
    )
  }

  function start(id: TimerId) {
    completedIds.current.delete(id)
    setTimers((current) =>
      current.map((timer) => {
        if (timer.id !== id) return timer
        const remainingMs =
          timer.remainingMs > 0 ? timer.remainingMs : timer.durationMs
        return {
          ...timer,
          remainingMs,
          endsAt: Date.now() + remainingMs,
          running: true,
          completed: false,
        }
      }),
    )
  }

  function pause(id: TimerId) {
    setTimers((current) =>
      current.map((timer) => {
        if (timer.id !== id || !timer.running || timer.endsAt == null) {
          return timer
        }
        return {
          ...timer,
          remainingMs: Math.max(0, timer.endsAt - Date.now()),
          endsAt: null,
          running: false,
        }
      }),
    )
  }

  function reset(id: TimerId) {
    completedIds.current.delete(id)
    setTimers((current) =>
      current.map((timer) =>
        timer.id === id
          ? {
              ...timer,
              remainingMs: timer.durationMs,
              endsAt: null,
              running: false,
              completed: false,
            }
          : timer,
      ),
    )
  }

  function dismissBanner() {
    setBanner(null)
  }

  return {
    timers: liveTimers,
    banner,
    dismissBanner,
    setDuration,
    start,
    pause,
    reset,
    activeTimers: liveTimers.filter((timer) => timer.running),
  }
}
