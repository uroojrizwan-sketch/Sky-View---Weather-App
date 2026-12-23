import { currentHourIndex, formatHour } from './time'

const toC = (value, unit) => (unit === 'F' ? (value - 32) * 5 / 9 : value)
const STORM = [95, 96, 99]

// Short, practical notes worked out from the forecast. "alert" marks serious ones.
export const getAdvice = (weather, unit) => {
  const { current, hourly, daily } = weather
  const start = currentHourIndex(hourly.time, current.time)
  const next = hourly.time.slice(start, start + 12).map((time, i) => ({
    time,
    rain: hourly.precipitation_probability?.[start + i] ?? 0,
    code: hourly.weather_code[start + i]
  }))
  const notes = []

  const storm = next.find(h => STORM.includes(h.code))
  if (storm) notes.push({ id: 'storm', alert: true, text: `Thunderstorm expected around ${formatHour(storm.time)}. Stay indoors if you can.` })

  const rain = next.find(h => h.rain >= 60)
  if (rain && !storm) notes.push({ id: 'rain', alert: true, text: `Take an umbrella: ${rain.rain}% chance of rain around ${formatHour(rain.time)}.` })

  const high = toC(daily.temperature_2m_max[0], unit)
  const low = toC(daily.temperature_2m_min[0], unit)
  if (high >= 40) notes.push({ id: 'heat', alert: true, text: 'Very hot today. Drink water and avoid the afternoon sun.' })
  else if (low <= 3) notes.push({ id: 'cold', alert: true, text: 'Very cold today. Wear warm layers.' })
  else if (low <= 12) notes.push({ id: 'jacket', text: 'Cool later on, so keep a jacket with you.' })

  const uv = daily.uv_index_max[0]
  if (uv >= 8) notes.push({ id: 'uv', alert: true, text: 'Very strong sun today. Use sunscreen and a hat.' })
  else if (uv >= 6) notes.push({ id: 'uv', text: 'Strong sun today. Sunscreen is a good idea.' })

  if (current.wind_speed_10m >= 40) notes.push({ id: 'wind', alert: true, text: 'Strong wind right now. Secure loose items.' })

  // Most comfortable dry hour left in today's daylight
  const today = daily.time[0]
  const outdoor = hourly.time
    .map((time, i) => ({ time, temp: toC(hourly.temperature_2m[i], unit), rain: hourly.precipitation_probability?.[i] ?? 0 }))
    .filter(h => h.time.startsWith(today) && h.time > current.time && h.time.slice(11, 13) >= '07' && h.time.slice(11, 13) <= '18' && h.rain < 30)
  if (outdoor.length >= 2 && !storm) {
    const best = outdoor.reduce((a, b) => Math.abs(b.temp - 23) + b.rain / 10 < Math.abs(a.temp - 23) + a.rain / 10 ? b : a)
    notes.push({ id: 'outdoor', text: `Best time to go out: around ${formatHour(best.time)}.` })
  }

  if (!notes.length) notes.push({ id: 'fine', text: 'No rain or extreme weather expected in the next 12 hours.' })
  return notes
}
