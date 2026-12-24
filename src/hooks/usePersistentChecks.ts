import { useEffect, useMemo, useState } from 'react'

export function usePersistentChecks(storageKey: string, ids: string[]) {
  const [checked, setChecked] = useState<Record<string, boolean>>({})
  const [hydrated, setHydrated] = useState(false)

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(storageKey)
      if (raw) {
        const parsed = JSON.parse(raw) as Record<string, boolean>
        setChecked(parsed)
      }
    } catch {
      setChecked({})
    } finally {
      setHydrated(true)
    }
  }, [storageKey])

  useEffect(() => {
    if (!hydrated) return
    window.localStorage.setItem(storageKey, JSON.stringify(checked))
  }, [checked, hydrated, storageKey])

  const completedCount = useMemo(
    () => ids.filter((id) => checked[id]).length,
    [checked, ids],
  )

  function toggle(id: string) {
    setChecked((current) => ({ ...current, [id]: !current[id] }))
  }

  function reset() {
    setChecked({})
  }

  return { checked, completedCount, toggle, reset, hydrated }
}
