import React, { useContext } from 'react'
import WeatherChart from '../components/WeatherChart'
import AnalyticsPanels from '../components/AnalyticsPanels'
import {
  CloudRain,
  Droplets,
  Wind,
  Thermometer
} from 'lucide-react'
import { WeatherContext } from '../context/WeatherContext'
import { SettingsContext } from '../context/SettingsContext'

const Charts = () => {
  const { weather, loading, error } = useContext(WeatherContext)
  const { preferences } = useContext(SettingsContext)

  const unit = preferences.temperature
  const daily = weather?.daily
  const hourly = weather?.hourly

  const average = (values) => {
    if (!values?.length) return null

    return values.reduce((sum, value) => sum + value, 0) / values.length
  }

  const avgTemp = average(daily?.temperature_2m_max?.map((max, index) =>
    (max + daily.temperature_2m_min[index]) / 2
  ))

  const avgHumidity = average(hourly?.relative_humidity_2m?.slice(0, 24))

  const totalRainfall = daily?.precipitation_sum?.slice(0, 7)
    .reduce((sum, value) => sum + value, 0)

  const avgWind = average(daily?.wind_speed_10m_max?.slice(0, 7))

  const stats = [
    {
      title: "Average Temperature",
      value: avgTemp !== null ? `${Math.round(avgTemp)}°${unit}` : '--',
      icon: Thermometer,
      color: "text-warm",
      bg: "bg-warm/12"
    },
    {
      title: "Average Humidity",
      value: avgHumidity !== null ? `${Math.round(avgHumidity)}%` : '--',
      icon: Droplets,
      color: "text-cool",
      bg: "bg-cool/12"
    },
    {
      title: "Rainfall",
      value: totalRainfall !== undefined
        ? `${totalRainfall.toFixed(1)} mm`
        : '--',
      icon: CloudRain,
      color: "text-violet",
      bg: "bg-violet/12"
    },
    {
      title: "Wind Speed",
      value: avgWind !== null ? `${Math.round(avgWind)} km/h` : '--',
      icon: Wind,
      color: "text-good",
      bg: "bg-good/12"
    }
  ]

  return (
    <div className="w-full min-w-0">

      <main className="w-full space-y-6">

        {/* Header */}
        <div>
          <h1 className="page-title">
            Weather Analytics
          </h1>

          <p className="text-ink-3 mt-1">
            Explore weather patterns and detailed statistics.
          </p>
        </div>

        {/* Loading / Error */}
        {loading ? (
          <div className="panel p-6 text-ink-3 animate-pulse">
            Loading weather statistics...
          </div>
        ) : error || !weather ? (
          <div className="panel p-6 text-danger">
            {error || 'Weather data unavailable.'}
          </div>
        ) : (
          <>
            {/* Statistics Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">

              {stats.map((item, index) => {
                const Icon = item.icon

                return (
                  <div
                    key={index}
                    className="panel p-5"
                  >

                    <div className="flex items-center justify-between">

                      <p className="text-sm text-ink-2">
                        {item.title}
                      </p>

                      <div className={`p-3 rounded-xl ${item.bg}`}>
                        <Icon size={22} className={item.color} />
                      </div>

                    </div>

                    <h2 className="text-4xl font-medium tracking-tight mt-4">
                      {item.value}
                    </h2>

                  </div>
                )
              })}

            </div>
          </>
        )}

        {/* Temperature Chart */}
        <WeatherChart />

        {/* Rainfall, humidity and insights */}
        {!loading && !error && weather && (
          <AnalyticsPanels weather={weather} unit={unit} />
        )}

      </main>

    </div>
  )
}

export default Charts
