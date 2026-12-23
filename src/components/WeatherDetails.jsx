import React, { useContext } from 'react'
import { Droplets, Wind, Eye, Sun } from "lucide-react"
import { WeatherContext } from '../context/WeatherContext'
import Skeleton from './Skeleton'
const WeatherDetails = () => {
  const { weather, loading, error } = useContext(WeatherContext)
  if (loading && !weather) {
    return <Skeleton label="Loading weather details" className="min-h-96" />
  }

  if (error && !weather) {
    return (
      <section className="panel p-6 text-danger">
        {error}
      </section>
    )
  }

  if (!weather) return null

  const humidity = weather.current.relative_humidity_2m
  const windSpeed = weather.current.wind_speed_10m

  // Get current hour index
  const currentTime = weather.current.time.slice(0, 13)

  const hourIndex = weather.hourly.time.findIndex(
    time => time.slice(0, 13) === currentTime
  )

  // Visibility conversion
  const visibilityValue = hourIndex >= 0
    ? weather.hourly.visibility[hourIndex]
    : null

  const visibility = visibilityValue != null
    ? (visibilityValue / 1000).toFixed(1)
    : '--'

  // Daily UV Index
  const uvIndex = weather.daily.uv_index_max[0]

  // Humidity description
  const getHumidityStatus = (value) => {
    if (value < 30) return 'Low humidity'
    if (value < 60) return 'Comfortable humidity'
    if (value < 80) return 'Moderate humidity'
    return 'High humidity'
  }

  // Wind description
  const getWindStatus = (value) => {
    if (value < 12) return 'Light breeze'
    if (value < 29) return 'Moderate breeze'
    if (value < 50) return 'Fresh breeze'
    return 'Strong wind'
  }

  // UV description
  const getUVStatus = (value) => {
    if (value <= 2) return 'Low'
    if (value <= 5) return 'Moderate'
    if (value <= 7) return 'High'
    if (value <= 10) return 'Very High'
    return 'Extreme'
  }

  const tiles = [
    {
      label: 'Humidity',
      value: humidity,
      suffix: '%',
      note: getHumidityStatus(humidity),
      icon: Droplets,
      color: 'text-cool',
      level: humidity
    },
    {
      label: 'Wind Speed',
      value: windSpeed,
      suffix: 'km/h',
      note: getWindStatus(windSpeed),
      icon: Wind,
      color: 'text-good',
      level: (windSpeed / 60) * 100
    },
    {
      label: 'Visibility',
      value: visibility,
      suffix: 'km',
      note: visibilityValue == null
        ? 'Data unavailable'
        : visibilityValue >= 10000
          ? 'Clear visibility'
          : visibilityValue >= 4000
            ? 'Moderate visibility'
            : 'Low visibility',
      icon: Eye,
      color: 'text-violet',
      level: (visibilityValue / 10000) * 100
    },
    {
      label: 'UV Index',
      value: uvIndex ?? '--',
      suffix: '',
      note: uvIndex == null ? 'Data unavailable' : getUVStatus(uvIndex),
      icon: Sun,
      color: 'text-sun',
      level: ((uvIndex ?? 0) / 11) * 100
    }
  ]

  return (
    <section className="panel p-5 sm:p-6 flex flex-col">

      <div>
        <h2 className="panel-title">
          Weather Details
        </h2>

        <p className="panel-sub">
          Today's weather highlights
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3 mt-5 flex-1">
        {tiles.map(({ label, value, suffix, note, icon: Icon, color, level }) => (
          <div key={label} className="rounded-2xl bg-surface-2 p-4 flex flex-col justify-between gap-3 min-w-0">

            <div className="flex items-center gap-2">
              <Icon size={18} className={`${color} shrink-0`} />
              <span className="text-sm text-ink-2 truncate">{label}</span>
            </div>

            <h3 className="text-3xl font-medium tracking-tight">
              {value}
              <span className="text-sm text-ink-3 ml-1 font-sans">{suffix}</span>
            </h3>

            <div>
              <div className="h-1.5 rounded-full bg-line overflow-hidden" aria-hidden="true">
                <div
                  className={`h-full rounded-full bg-current ${color}`}
                  style={{ width: `${Math.min(100, Math.max(0, level || 0))}%` }}
                />
              </div>
              <p className="text-xs text-ink-3 mt-2">{note}</p>
            </div>

          </div>
        ))}
      </div>

    </section>
  )
}

export default WeatherDetails
