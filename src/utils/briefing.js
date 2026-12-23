// Forecast messages used by the dashboard, notifications and the service worker.
const condition = (code) => {
  if (code === 0) return { text: 'clear sky', emoji: '☀️' }
  if (code <= 2) return { text: 'partly cloudy', emoji: '⛅' }
  if (code === 3) return { text: 'cloudy', emoji: '☁️' }
  if (code <= 48) return { text: 'foggy', emoji: '🌫️' }
  if (code <= 57) return { text: 'drizzle', emoji: '🌦️' }
  if (code <= 67 || (code >= 80 && code <= 82)) return { text: 'rain', emoji: '🌧️' }
  if (code <= 86) return { text: 'snow', emoji: '🌨️' }
  return { text: 'thunderstorms', emoji: '⛈️' }
}

const compare = (value, other, than) => {
  const difference = Math.round(value) - Math.round(other)
  if (difference === 0) return `About the same temperature as ${than}.`
  return `${Math.abs(difference)}° ${difference > 0 ? 'warmer' : 'cooler'} than ${than}.`
}

// kind is "today" or "tomorrow"
export const getBriefing = (weather, kind) => {
  const i = kind === 'tomorrow' ? 1 : 0
  const { daily, yesterday, unit = 'C' } = weather
  const info = condition(daily.weather_code[i])
  const max = daily.temperature_2m_max[i]
  const rain = daily.precipitation_probability_max[i] ?? 0
  const previous = i === 1 ? daily.temperature_2m_max[0] : yesterday?.max

  const sentences = [
    `${info.text[0].toUpperCase()}${info.text.slice(1)}, high ${Math.round(max)}°${unit}, low ${Math.round(daily.temperature_2m_min[i])}°${unit}.`,
    previous != null ? compare(max, previous, i === 1 ? 'today' : 'yesterday') : '',
    rain >= 30 ? `${rain}% chance of rain, so take an umbrella.` : ''
  ]

  return {
    kind,
    date: daily.time[i],
    title: `${info.emoji} ${kind === 'tomorrow' ? 'Tomorrow' : 'Today'} in ${weather.location.name}`,
    body: sentences.filter(Boolean).join(' ')
  }
}

// Which briefing is due at this moment (city time, "HH:MM"), if any
export const dueBriefing = (now, morning = '07:00', evening = '19:00') => {
  if (now >= evening) return 'tomorrow'
  if (now >= morning) return 'today'
  return null
}
