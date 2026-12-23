import React, { useContext } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { WeatherContext } from '../context/WeatherContext'
import useCarousel from '../hooks/useCarousel'
import Skeleton from './Skeleton'
import { currentHourIndex, formatHour } from '../utils/time'
import { Droplet } from 'lucide-react'
import {
  Sun,
  CloudSun,
  Cloud,
  CloudRain,
  CloudDrizzle,
  CloudSnow,
  CloudFog,
  CloudLightning
} from 'lucide-react'
// Weather condition icons
const getWeatherInfo = (code) => {

  if (code === 0) return { icon: Sun, label: "Clear Sky" }

  if ([1, 2].includes(code))
    return { icon: CloudSun, label: "Partly Cloudy" }

  if (code === 3)
    return { icon: Cloud, label: "Overcast" }

  if ([45, 48].includes(code))
    return { icon: CloudFog, label: "Foggy" }

  if ([51, 53, 55, 56, 57].includes(code))
    return { icon: CloudDrizzle, label: "Drizzle" }

  if ([61, 63, 65, 66, 67, 80, 81, 82].includes(code))
    return { icon: CloudRain, label: "Rainy" }

  if ([71, 73, 75, 77, 85, 86].includes(code))
    return { icon: CloudSnow, label: "Snowy" }

  if ([95, 96, 99].includes(code))
    return { icon: CloudLightning, label: "Thunderstorm" }

  return { icon: CloudSun, label: "Unknown" }
}

const HourlyForcast = () => {

  const { weather, loading, error } = useContext(WeatherContext)
  const { ref, canPrev, canNext, scrollPrev, scrollNext } = useCarousel()

  // Loading
  if (loading) {
    return <Skeleton label="Loading hourly forecast" className="min-h-72" />
  }

  // Error
  if (error || !weather?.hourly) {
    return (
      <div className="panel w-full min-h-60 p-6 flex items-center justify-center">
        <p className="text-danger text-center">
          {error || "Hourly forecast unavailable."}
        </p>
      </div>
    )
  }

  const { hourly, current } = weather

  // Start from the hour we are currently in
  const startIndex = currentHourIndex(hourly.time, current.time)

  // Next 12 hours
  const hourlyData = hourly.time
    .slice(startIndex, startIndex + 12)
    .map((time, index) => {

      const actualIndex = startIndex + index

      const formattedTime = index === 0
        ? "Now"
        : formatHour(time)

      return {
        time: formattedTime,
        temp: Math.round(hourly.temperature_2m[actualIndex]),
        wind: Math.round(hourly.wind_speed_10m[actualIndex]),
        code: hourly.weather_code[actualIndex],
        rain: hourly.precipitation_probability?.[actualIndex] ?? 0
      }
    })

  return (

    <div className="panel w-full p-5 sm:p-6">

      {/* Header */}
      <div className="flex items-center justify-between gap-3 mb-4">

        <div className="min-w-0">
          <h2 className="panel-title">
            Hourly Forecast
          </h2>

          <p className="panel-sub">
            Next 12 hours
          </p>
        </div>

        {/* Navigation Arrows */}
        {(canPrev || canNext) && (
          <div className="flex items-center gap-2 shrink-0">
            <button onClick={scrollPrev} disabled={!canPrev} className="icon-btn" aria-label="Previous hours">
              <ChevronLeft size={18} />
            </button>

            <button onClick={scrollNext} disabled={!canNext} className="icon-btn" aria-label="Next hours">
              <ChevronRight size={18} />
            </button>
          </div>
        )}

      </div>

      {/* Hourly Cards */}
      <div
        ref={ref}
        className="grid grid-flow-col auto-cols-[calc((100%-1rem)/3)] sm:auto-cols-[calc((100%-2rem)/5)] md:auto-cols-[calc((100%-2.5rem)/6)] xl:auto-cols-[calc((100%-4.5rem)/10)] gap-2 overflow-x-auto snap-x no-scrollbar"
      >

        {hourlyData.map((hour, index) => {

          const WeatherIcon = getWeatherInfo(hour.code).icon
          const isNow = index === 0

          return (

            <div
              key={hour.time + index}
              className={`relative snap-start flex flex-col items-center gap-3 rounded-full px-2 py-5 min-w-0 ${
                isNow ? "bg-accent-solid text-white" : "bg-surface-2"
              }`}
              title={getWeatherInfo(hour.code).label}
            >

              <p className={`text-sm font-semibold ${isNow ? "text-white" : "text-ink-2"}`}>
                {hour.time}
              </p>

              <WeatherIcon
                size={30}
                strokeWidth={1.6}
                className={isNow ? "text-white" : "text-accent"}
              />

              <h3 className="text-2xl font-medium">
                {hour.temp}°
              </h3>

              <p className={`flex items-center gap-1 text-xs font-semibold ${isNow ? "text-white" : "text-cool"}`} title="Chance of rain">
                <Droplet size={11} fill="currentColor" />
                {hour.rain}%
              </p>

              <p className={`text-xs text-center ${isNow ? "text-white/90" : "text-ink-3"}`}>
                {hour.wind} km/h
                <span className="sr-only"> wind</span>
              </p>

            </div>

          )
        })}

      </div>

    </div>
  )
}

export default HourlyForcast
