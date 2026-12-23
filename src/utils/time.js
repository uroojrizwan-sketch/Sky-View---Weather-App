// The API returns times already in the city's local time ("2026-12-23T07:10"),
// so they are read directly instead of being converted by the browser's time zone.
const parts = (iso) => {
  const hour = Number(iso.slice(11, 13))
  return { hour, minute: iso.slice(14, 16), period: hour < 12 ? 'AM' : 'PM', h12: hour % 12 || 12 }
}

export const formatClock = (iso) => {
  if (!iso) return '--:--'
  const { h12, minute, period } = parts(iso)
  return `${String(h12).padStart(2, '0')}:${minute} ${period}`
}

export const formatHour = (iso) => {
  const { h12, period } = parts(iso)
  return `${h12} ${period}`
}

// Index of the hourly entry that contains the current time
export const currentHourIndex = (times, now) => {
  const index = times.findIndex(time => time.slice(0, 13) === now.slice(0, 13))
  return index === -1 ? 0 : index
}
