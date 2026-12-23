import React, { useContext } from 'react'
import { Sunrise, Sunset } from "lucide-react"
import { WeatherContext } from '../context/WeatherContext'
import { formatClock } from '../utils/time'
const SunriseSunset = () => {
    const { weather, loading, error } = useContext(WeatherContext)
    if (loading) {
        return (
            <section className="panel p-6">
                <p className="text-ink-3">Loading sun schedule...</p>
            </section>
        )
    }

    if (error || !weather?.daily) {
        return (
            <section className="panel p-6">
                <p className="text-danger">
                    Unable to load sun schedule.
                </p>
            </section>
        )
    }

    const sunrise = weather.daily.sunrise?.[0]
    const sunset = weather.daily.sunset?.[0]
    const currentTime = weather.current?.time

    const formatTime = formatClock

    const getMinutes = (time) => {
        if (!time) return 0

        const date = new Date(time)

        return date.getHours() * 60 + date.getMinutes()
    }

    const sunriseMinutes = getMinutes(sunrise)
    const sunsetMinutes = getMinutes(sunset)
    const currentMinutes = getMinutes(currentTime)

    const daylightDuration = sunsetMinutes - sunriseMinutes

    const progress = daylightDuration > 0
        ? Math.min(100, Math.max(
            0,
            ((currentMinutes - sunriseMinutes) / daylightDuration) * 100
        ))
        : 0

    const isDaytime =
        currentMinutes >= sunriseMinutes &&
        currentMinutes <= sunsetMinutes

    // Point on the arc: a quadratic curve from (20,110) via (150,-60) to (280,110)
    const t = progress / 100
    const sunX = 20 + 260 * t
    const sunY = 110 - 340 * t * (1 - t)

    return (
        <section className="panel p-5 sm:p-6 flex flex-col">

            <div>
                <h2 className="panel-title">
                    Sun Schedule
                </h2>

                <p className="panel-sub">
                    Sunrise & Sunset
                </p>
            </div>

            {/* Daylight arc */}
            <div className="flex-1 flex flex-col justify-center py-4">
                <svg viewBox="0 0 300 130" className="w-full max-w-md mx-auto overflow-visible" role="img" aria-label={`${Math.round(progress)}% of daylight has passed`}>
                    <path d="M20 110 Q150 -60 280 110" fill="none" stroke="var(--line)" strokeWidth="3" strokeDasharray="2 8" strokeLinecap="round" />
                    <path d="M20 110 Q150 -60 280 110" fill="none" stroke="var(--sun)" strokeWidth="4" strokeLinecap="round" pathLength="100" strokeDasharray={`${progress} 100`} style={{ opacity: progress > 0 ? 1 : 0, strokeDashoffset: 0 }} />
                    <line x1="0" y1="110" x2="300" y2="110" stroke="var(--line)" strokeWidth="1.5" />
                    {isDaytime && <circle cx={sunX} cy={sunY} r="18" fill="var(--sun)" opacity="0.2" />}
                    <circle cx={sunX} cy={sunY} r="9" fill="var(--sun)" opacity={isDaytime ? 1 : 0.5} />
                </svg>

                <p className="text-sm text-ink-2 mt-3 text-center">
                    {isDaytime
                        ? `${Math.round(progress)}% daylight completed`
                        : currentMinutes > sunsetMinutes
                            ? "Sun has set for today"
                            : "Sunrise is yet to come"
                    }
                </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
                <div className="rounded-2xl bg-surface-2 p-4">
                    <div className="flex items-center gap-2 text-sm text-ink-2">
                        <Sunrise size={18} className="text-warm" />
                        Sunrise
                    </div>
                    <h3 className="text-xl font-semibold mt-1">
                        {formatTime(sunrise)}
                    </h3>
                </div>

                <div className="rounded-2xl bg-surface-2 p-4">
                    <div className="flex items-center gap-2 text-sm text-ink-2">
                        <Sunset size={18} className="text-violet" />
                        Sunset
                    </div>
                    <h3 className="text-xl font-semibold mt-1">
                        {formatTime(sunset)}
                    </h3>
                </div>
            </div>

        </section>
    )
}

export default SunriseSunset
