import React, { useContext, useState } from 'react'
import {
  ChevronLeft, ChevronRight, Droplet, Sun, CloudSun, Cloud, CloudFog,
  CloudDrizzle, CloudRain, CloudSnow, Snowflake, CloudLightning
} from 'lucide-react'
import useCarousel from '../hooks/useCarousel'
import DayDetails from './DayDetails'
import { SettingsContext } from '../context/SettingsContext'
import Skeleton from './Skeleton'
import { WeatherContext } from '../context/WeatherContext'
const WeeklyForcast = () => {
  const { weather, loading, error } = useContext(WeatherContext)
  const { ref, canPrev, canNext, scrollPrev, scrollNext } = useCarousel()
  const { preferences } = useContext(SettingsContext)
  const [selected, setSelected] = useState(null)

  const getWeatherInfo = (code) => {

    if (code === 0) return { icon: Sun, condition: 'Sunny' }

    if ([1, 2].includes(code))
      return { icon: CloudSun, condition: 'Partly Cloudy' }

    if (code === 3)
      return { icon: Cloud, condition: 'Cloudy' }

    if ([45, 48].includes(code))
      return { icon: CloudFog, condition: 'Foggy' }

    if ([51, 53, 55, 56, 57].includes(code))
      return { icon: CloudDrizzle, condition: 'Drizzle' }

    if ([61, 63, 65, 66, 67].includes(code))
      return { icon: CloudRain, condition: 'Rainy' }

    if ([71, 73, 75, 77].includes(code))
      return { icon: Snowflake, condition: 'Snowy' }

    if ([80, 81, 82].includes(code))
      return { icon: CloudRain, condition: 'Rain Showers' }

    if ([85, 86].includes(code))
      return { icon: CloudSnow, condition: 'Snow Showers' }

    if ([95, 96, 99].includes(code))
      return { icon: CloudLightning, condition: 'Thunderstorm' }

    return { icon: CloudSun, condition: 'Unknown' }
  }

  // Format API dates
  const formatDay = (date, index) => {

    if (index === 0) return 'Today'

    return new Date(`${date}T12:00:00`).toLocaleDateString(
      'en-US',
      { weekday: 'long' }
    )
  }

  // Convert API data into cards
  const weeklyData = weather?.daily
    ? weather.daily.time.map((date, index) => {

        const info = getWeatherInfo(
          weather.daily.weather_code[index]
        )

        return {
          day: formatDay(date, index),
          icon: info.icon,
          condition: info.condition,
          max: Math.round(weather.daily.temperature_2m_max[index]),
          min: Math.round(weather.daily.temperature_2m_min[index]),
          rain: Math.round(
            weather.daily.precipitation_probability_max[index] ?? 0
          )
        }

      })
    : []

  // Shared scale so each day's range bar is comparable across the week
  const weekLow = Math.min(...weeklyData.map(d => d.min))
  const weekHigh = Math.max(...weeklyData.map(d => d.max))
  const span = weekHigh - weekLow || 1

  // Loading
  if (loading && !weather) {
    return <Skeleton label="Loading weekly forecast" className="min-h-80" />
  }

  // Error
  if (error && !weather) {
    return (
      <div className="panel w-full p-6 text-danger">
        {error}
      </div>
    )
  }

  if (!weeklyData.length) return null

  return (

    <div className="panel w-full p-5 sm:p-6">

      {/* Header */}
      <div className="flex items-center justify-between gap-3 mb-4">

        <div>
          <h2 className="panel-title">
            Weekly Forecast
          </h2>

          <p className="panel-sub">
            Next 7 days. Select a day for details.
          </p>
        </div>

        {/* Navigation Arrows */}
        {(canPrev || canNext) && (
          <div className="flex items-center gap-2 shrink-0">
            <button onClick={scrollPrev} disabled={!canPrev} className="icon-btn" aria-label="Previous days">
              <ChevronLeft size={18} />
            </button>

            <button onClick={scrollNext} disabled={!canNext} className="icon-btn" aria-label="Next days">
              <ChevronRight size={18} />
            </button>
          </div>
        )}

      </div>

      {/* Weekly Cards */}
      <div
        ref={ref}
        className="grid grid-flow-col auto-cols-[calc((100%-0.5rem)/2)] sm:auto-cols-[calc((100%-1.5rem)/4)] xl:auto-cols-[calc((100%-3rem)/7)] gap-2 overflow-x-auto snap-x no-scrollbar"
      >

        {weeklyData.map((day, index) => {
          const Icon = day.icon
          const top = ((weekHigh - day.max) / span) * 100
          const bottom = ((day.min - weekLow) / span) * 100

          return (
            <button
              type="button"
              onClick={() => setSelected(selected === index ? null : index)}
              aria-expanded={selected === index}
              key={day.day + index}
              className={`hover:border-accent transition-colors snap-start min-w-0 flex flex-col items-center gap-2 rounded-2xl p-3 sm:p-4 border ${
                selected === index
                  ? "border-accent bg-accent-soft ring-2 ring-accent"
                  : index === 0
                    ? "border-accent bg-accent-soft"
                    : "border-transparent bg-surface-2"
              }`}
            >

              {/* Day */}
              <p className="text-sm font-bold text-center">
                {day.day}
              </p>

              {/* Weather Icon */}
              <Icon
                size={34}
                strokeWidth={1.5}
                className={Icon === Sun ? "text-sun" : "text-accent"}
                aria-hidden="true"
              />

              {/* Condition */}
              <p className="text-xs text-ink-3 text-center min-h-8">
                {day.condition}
              </p>

              {/* Temperature range */}
              <span className="text-lg font-bold font-display">
                {day.max}°
              </span>

              <div className="relative w-2 h-20 rounded-full bg-line" aria-hidden="true">
                <div
                  className="absolute inset-x-0 min-h-2 rounded-full bg-linear-to-b from-warm to-cool"
                  style={{ top: `${top}%`, bottom: `${bottom}%` }}
                />
              </div>

              <span className="text-sm text-ink-3 font-semibold">
                {day.min}°
              </span>

              {/* Rain Probability */}
              <div className="flex items-center gap-1 text-xs font-semibold text-cool" title="Chance of rain">
                <Droplet size={12} fill="currentColor" />
                <span>{day.rain}%</span>
              </div>

            </button>
          )
        })}

      </div>

      {selected != null && (
        <DayDetails
          weather={weather}
          index={selected}
          title={weeklyData[selected].day}
          unit={preferences.temperature}
          onClose={() => setSelected(null)}
        />
      )}

    </div>
  )
}

export default WeeklyForcast
