import { useEffect, useState } from 'react'

type WakeLockSentinelLike = {
  released: boolean
  release: () => Promise<void>
  addEventListener: (type: 'release', listener: () => void) => void
}

export function useWakeLock() {
  const [supported, setSupported] = useState(false)
  const [enabled, setEnabled] = useState(false)
  const [active, setActive] = useState(false)
  const [message, setMessage] = useState<string | null>(null)

  useEffect(() => {
    setSupported(
      typeof navigator !== 'undefined' &&
        typeof navigator.wakeLock?.request === 'function',
    )
  }, [])

  useEffect(() => {
    if (!enabled) {
      setActive(false)
      return
    }

    let sentinel: WakeLockSentinelLike | null = null
    let cancelled = false

    async function requestLock() {
      try {
        const wakeLock = navigator.wakeLock
        if (!wakeLock) {
          setMessage('Den här webbläsaren kan inte hålla skärmen vaken.')
          setEnabled(false)
          return
        }

        sentinel = (await wakeLock.request('screen')) as WakeLockSentinelLike
        if (cancelled) {
          await sentinel.release()
          return
        }

        setActive(true)
        setMessage('Skärmen hålls vaken medan du lagar mat.')
        sentinel.addEventListener('release', () => {
          setActive(false)
        })
      } catch {
        setActive(false)
        setMessage('Kunde inte hålla skärmen vaken just nu.')
      }
    }

    void requestLock()

    function handleVisibility() {
      if (document.visibilityState === 'visible' && enabled) {
        void requestLock()
      }
    }

    document.addEventListener('visibilitychange', handleVisibility)

    return () => {
      cancelled = true
      document.removeEventListener('visibilitychange', handleVisibility)
      void sentinel?.release()
    }
  }, [enabled])

  function toggle() {
    if (!supported) {
      setMessage('Skärmlås saknas i den här webbläsaren.')
      return
    }
    setEnabled((current) => !current)
    if (enabled) {
      setMessage(null)
    }
  }

  return { supported, enabled, active, message, toggle }
}
