export function playKitchenChime() {
  if (typeof window === 'undefined') return

  const AudioContextClass =
    window.AudioContext ||
    (window as typeof window & { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext

  if (!AudioContextClass) return

  const context = new AudioContextClass()
  const now = context.currentTime

  const notes = [
    { frequency: 523.25, start: 0, duration: 0.18 },
    { frequency: 659.25, start: 0.16, duration: 0.22 },
    { frequency: 783.99, start: 0.34, duration: 0.36 },
  ]

  for (const note of notes) {
    const oscillator = context.createOscillator()
    const gain = context.createGain()
    oscillator.type = 'sine'
    oscillator.frequency.value = note.frequency
    gain.gain.setValueAtTime(0.0001, now + note.start)
    gain.gain.exponentialRampToValueAtTime(0.08, now + note.start + 0.03)
    gain.gain.exponentialRampToValueAtTime(0.0001, now + note.start + note.duration)
    oscillator.connect(gain)
    gain.connect(context.destination)
    oscillator.start(now + note.start)
    oscillator.stop(now + note.start + note.duration + 0.02)
  }

  window.setTimeout(() => {
    void context.close()
  }, 900)
}

export function vibrateIfSupported() {
  if (typeof navigator === 'undefined') return
  navigator.vibrate?.([160, 70, 160])
}
