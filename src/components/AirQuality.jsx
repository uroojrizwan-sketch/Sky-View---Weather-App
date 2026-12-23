import React, { useContext, useEffect, useState } from 'react'
import { WeatherContext } from '../context/WeatherContext'

// US AQI bands
const LEVELS = [
  { max: 50, label: 'Good', tip: 'A good day to be outdoors.', color: '#35b779' },
  { max: 100, label: 'Moderate', tip: 'Fine for most people.', color: '#d9a400' },
  { max: 150, label: 'Unhealthy for sensitive groups', tip: 'Children, older people and people with asthma should limit long outdoor activity.', color: '#e8772e' },
  { max: 200, label: 'Unhealthy', tip: 'Limit time outdoors. A mask helps.', color: '#dd4451' },
  { max: 300, label: 'Very unhealthy', tip: 'Avoid outdoor exercise and keep windows closed.', color: '#9b59c9' },
  { max: Infinity, label: 'Hazardous', tip: 'Stay indoors.', color: '#96304a' }
]

const AirQuality = () => {
  const { weather } = useContext(WeatherContext)
  const [result, setResult] = useState(null)

  const latitude = weather?.location.latitude
  const longitude = weather?.location.longitude
  const key = `${latitude},${longitude}`

  useEffect(() => {
    if (latitude == null) return
    const controller = new AbortController()
    const params = new URLSearchParams({ latitude, longitude, current: 'us_aqi,pm2_5,pm10,ozone', timezone: 'auto' })

    fetch(`https://air-quality-api.open-meteo.com/v1/air-quality?${params}`, { signal: controller.signal })
      .then(response => {
        if (!response.ok) throw new Error('Air quality request failed')
        return response.json()
      })
      .then(data => setResult({ key, data: data.current }))
      .catch(err => {
        if (err.name !== 'AbortError') setResult({ key, data: null })
      })

    return () => controller.abort()
  }, [latitude, longitude, key])

  const fresh = result?.key === key
  const air = fresh ? result.data : null
  const aqi = air?.us_aqi
  const level = aqi != null ? LEVELS.find(l => aqi <= l.max) : null

  return (
    <section className="panel p-5 sm:p-6 flex flex-col gap-5">
      <div>
        <h2 className="panel-title">Air Quality</h2>
        <p className="panel-sub">US AQI right now</p>
      </div>

      {!level ? (
        <p className="text-sm text-ink-3">{fresh ? 'Air quality is unavailable for this location.' : 'Loading air quality...'}</p>
      ) : (
        <>
          <div>
            <div className="flex items-baseline gap-3 flex-wrap">
              <span className="font-display text-6xl font-light tracking-tight">{Math.round(aqi)}</span>
              <span className="font-bold">{level.label}</span>
            </div>

            <div className="relative h-2.5 rounded-full mt-4" style={{ background: 'linear-gradient(90deg,#35b779 0 16.6%,#d9a400 16.6% 33.3%,#e8772e 33.3% 50%,#dd4451 50% 66.6%,#9b59c9 66.6% 83.3%,#96304a 83.3%)' }} aria-hidden="true">
              <span className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-white border-[3px]" style={{ left: `${Math.min(aqi / 300, 1) * 100}%`, borderColor: level.color }} />
            </div>

            <p className="text-sm text-ink-2 mt-4">{level.tip}</p>
          </div>

          <dl className="grid grid-cols-3 gap-2 mt-auto">
            {[['PM2.5', air.pm2_5], ['PM10', air.pm10], ['Ozone', air.ozone]].map(([label, value]) => (
              <div key={label} className="rounded-2xl bg-surface-2 p-3">
                <dt className="text-xs text-ink-3">{label}</dt>
                <dd className="font-bold">{value != null ? Math.round(value) : '--'}</dd>
                <dd className="text-[11px] text-ink-3">µg/m³</dd>
              </div>
            ))}
          </dl>
        </>
      )}
    </section>
  )
}

export default AirQuality
