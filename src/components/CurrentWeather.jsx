import React, { useContext } from 'react'
import {
  CloudSun,
  Cloud,
  CloudRain,
  CloudDrizzle,
  CloudSnow,
  CloudFog,
  Sun,
  CloudLightning,
  MapPin,
  ArrowUp,
  ArrowDown,
  Heart,
  RefreshCw,
  Share2
} from "lucide-react"
import { WeatherContext } from '../context/WeatherContext'
import { SettingsContext } from '../context/SettingsContext'
import { FavouritesContext } from '../context/FavouritesContext'
import SkyScene from './SkyScene'
import { toast } from '../utils/notify'
import { getBriefing } from '../utils/briefing'
import { formatClock } from '../utils/time'
import Skeleton from './Skeleton'
import { getSkyType } from '../utils/skyType'

// Weather code converter
const getWeatherInfo = (code) => {

  if (code === 0) return { text: "Clear Sky", icon: Sun }

  if (code === 1 || code === 2)
    return { text: "Partly Cloudy", icon: CloudSun }

  if (code === 3) return { text: "Overcast", icon: Cloud }

  if ([45, 48].includes(code))
    return { text: "Foggy", icon: CloudFog }

  if ([51, 53, 55, 56, 57].includes(code))
    return { text: "Drizzle", icon: CloudDrizzle }

  if ([61, 63, 65, 66, 67, 80, 81, 82].includes(code))
    return { text: "Rainy", icon: CloudRain }

  if ([71, 73, 75, 77, 85, 86].includes(code))
    return { text: "Snowy", icon: CloudSnow }

  if ([95, 96, 99].includes(code))
    return { text: "Thunderstorm", icon: CloudLightning }

  return { text: "Unknown", icon: CloudSun }
}

const CurrentWeather = () => {

  const { weather, loading, error, refreshWeather, refreshing } = useContext(WeatherContext)
  const { preferences } = useContext(SettingsContext)

  const {
    toggleFavourite,
    isFavourite
  } = useContext(FavouritesContext)

  const unit = preferences.temperature

  if (loading) {
    return <Skeleton label="Loading current weather" className="min-h-96" />
  }

  if (error || !weather) {
    return (
      <div className="panel p-8 flex items-center justify-center min-h-96">
        <p className="text-danger text-center">
          {error || "Weather data unavailable."}
        </p>
      </div>
    )
  }
  const current = weather.current
  const daily = weather.daily
  const location = weather.location
  const currentTemp = Math.round(current.temperature_2m)
  const maxTemp = Math.round(daily.temperature_2m_max[0])
  const minTemp = Math.round(daily.temperature_2m_min[0])
  const weatherInfo = getWeatherInfo(current.weather_code)
  const WeatherIcon = weatherInfo.icon
  const isDay = current.is_day !== 0

  // Current city favourite status
  const city = {
    name: location.name,
    country: location.country,
    latitude: location.latitude,
    longitude: location.longitude
  }

  const favourite = isFavourite(city)

  const share = async () => {
    const { title, body } = getBriefing(weather, 'today')
    const text = `${title}: ${body}`
    try {
      if (navigator.share) await navigator.share({ title, text })
      else {
        await navigator.clipboard.writeText(text)
        toast('Forecast copied', 'Paste it into any chat or message.')
      }
    } catch (err) {
      if (err.name !== 'AbortError') toast('Could not share', 'Your browser blocked sharing.')
    }
  }

  return (
    <div className={`sky sky-${getSkyType(current.weather_code, isDay)} rounded-4xl p-6 sm:p-8 flex flex-col justify-between gap-8 min-h-96 shadow-xl`}>

      <SkyScene code={current.weather_code} isDay={isDay} />

      {/* Card Header */}
      <div className="flex items-start justify-between gap-3">

        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <MapPin size={18} className="shrink-0" />
            <h2 className="text-xl sm:text-2xl font-semibold truncate">
              {location.name}, {location.country}
            </h2>
          </div>

          <p className="text-sm text-white/85 mt-1">
            Today's weather, updated {formatClock(current.time)}
          </p>
        </div>

        <div className="flex gap-2 shrink-0">
        <button type="button" onClick={refreshWeather} disabled={refreshing} className="p-3 rounded-full bg-black/20 hover:bg-black/35" aria-label="Refresh weather" title="Refresh weather">
          <RefreshCw size={20} className={refreshing ? 'animate-spin' : ''} />
        </button>

        <button type="button" onClick={share} className="p-3 rounded-full bg-black/20 hover:bg-black/35" aria-label="Share today's forecast" title="Share today's forecast">
          <Share2 size={20} />
        </button>

        {/* Favourite Button */}
        <button
          type="button"
          onClick={() => toggleFavourite(city)}
          className={`shrink-0 p-3 rounded-full transition-colors ${
            favourite
              ? "bg-white text-[#e0356f]"
              : "bg-black/20 text-white hover:bg-black/35"
          }`}
          title={
            favourite
              ? "Remove from favourites"
              : "Add to favourites"
          }
          aria-label={
            favourite
              ? "Remove from favourites"
              : "Add to favourites"
          }
        >
          <Heart
            size={20}
            fill={favourite ? "currentColor" : "none"}
          />
        </button>
        </div>
      </div>

      {/* Temperature */}
      <div>
        <h1 className="flex items-start text-[6.5rem] sm:text-[9rem] leading-[0.9] font-extralight tracking-tighter [text-shadow:0_4px_30px_rgb(0_0_0/0.18)]">
          {currentTemp}°
          <span className="text-3xl sm:text-4xl font-light tracking-normal mt-3 ml-1">
            {unit}
          </span>
        </h1>

        <p className="flex items-center gap-2 text-2xl font-medium font-display mt-4">
          <WeatherIcon size={28} strokeWidth={1.7} />
          {weatherInfo.text}
        </p>

        <p className="text-white/85 mt-1">
          Feels like {Math.round(current.apparent_temperature)}°{unit}
        </p>
      </div>

      {/* Today at a glance */}
      <dl className="grid grid-cols-4 gap-2">
        {[['Morning', '09'], ['Afternoon', '14'], ['Evening', '18'], ['Night', '22']].map(([label, hour]) => {
          const i = weather.hourly.time.indexOf(`${daily.time[0]}T${hour}:00`)
          if (i === -1) return null
          const PartIcon = getWeatherInfo(weather.hourly.weather_code[i]).icon
          return (
            <div key={label} className="rounded-2xl bg-black/20 py-3 flex flex-col items-center gap-1">
              <dt className="text-xs text-white/85">{label}</dt>
              <dd className="flex flex-col items-center gap-1">
                <PartIcon size={20} strokeWidth={1.7} />
                <span className="font-bold">{Math.round(weather.hourly.temperature_2m[i])}°</span>
              </dd>
            </div>
          )
        })}
      </dl>

      {/* High / Low */}
      <div className="flex flex-wrap gap-3">
        <div className="flex items-center gap-2 rounded-full bg-black/25 px-4 py-2">
          <ArrowUp size={16} />
          <span className="text-sm text-white/85">High</span>
          <span className="font-bold">{maxTemp}°{unit}</span>
        </div>

        <div className="flex items-center gap-2 rounded-full bg-black/25 px-4 py-2">
          <ArrowDown size={16} />
          <span className="text-sm text-white/85">Low</span>
          <span className="font-bold">{minTemp}°{unit}</span>
        </div>
      </div>

    </div>
  )
}

export default CurrentWeather
