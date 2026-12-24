export function formatDuration(ms: number) {
  const totalSeconds = Math.max(0, Math.ceil(ms / 1000))
  const hours = Math.floor(totalSeconds / 3600)
  const minutes = Math.floor((totalSeconds % 3600) / 60)
  const seconds = totalSeconds % 60

  if (hours > 0) {
    return `${hours}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
  }

  return `${minutes}:${String(seconds).padStart(2, '0')}`
}

export function formatClockLabel(ms: number) {
  const totalMinutes = ms / 60000
  if (totalMinutes >= 60) {
    const hours = Math.floor(totalMinutes / 60)
    const minutes = totalMinutes % 60
    return minutes === 0
      ? `${hours} h 00 min`
      : `${hours} h ${String(minutes).padStart(2, '0')} min`
  }

  if (Number.isInteger(totalMinutes)) {
    return `${totalMinutes} min`
  }

  return `${String(totalMinutes).replace('.', ',')} min`
}
