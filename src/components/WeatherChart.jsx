import React, { useContext } from 'react'
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip
} from 'recharts'
import { WeatherContext } from '../context/WeatherContext'
import { SettingsContext } from '../context/SettingsContext'
import Skeleton from './Skeleton'
const WeatherChart = () => {
  const { weather, loading, error } = useContext(WeatherContext)
  const { preferences } = useContext(SettingsContext)
  const unit = preferences.temperature

  // Loading State
  if (loading) {
    return <Skeleton label="Loading weekly temperature trend" className="min-h-96" />
  }

  // Error State
  if (error || !weather?.daily) {
    return (
      <div className="panel w-full min-h-80 p-6 flex items-center justify-center">
        <p className="text-danger text-center">
          {error || "Weekly chart data unavailable."}
        </p>
      </div>
    )
  }

  const daily = weather.daily

  //  api data to chart data
  const weeklyData = daily.time.slice(0, 7).map((date, index) => {

    const dateObj = new Date(`${date}T12:00:00`)

    const day = index === 0
      ? 'Today'
      : dateObj.toLocaleDateString('en-US', {
          weekday: 'short'
        })

    return {
      day,
      maxTemp: Math.round(daily.temperature_2m_max[index]),
      minTemp: Math.round(daily.temperature_2m_min[index])
    }
  })

  return (
    <div className="panel w-full p-5 sm:p-6 flex flex-col">

      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">

        <div>
          <h2 className="panel-title">
            Weekly Temperature Trend
          </h2>

          <p className="panel-sub">
            Temperature changes over 7 days
          </p>
        </div>

        <div className="flex items-center gap-4">

          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-warm"></span>
            <span className="text-xs text-ink-3">Max</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-cool"></span>
            <span className="text-xs text-ink-3">Min</span>
          </div>

        </div>

      </div>

      {/* Weekly Chart */}
      <div className="w-full h-70 sm:h-82.5 xl:grow">

        <ResponsiveContainer width="100%" height="100%">

          <AreaChart
            data={weeklyData}
            margin={{ top: 10, right: 10, left: -15, bottom: 0 }}
          >

            <defs>

              <linearGradient id="maxGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--warm)" stopOpacity={0.3} />
                <stop offset="100%" stopColor="var(--warm)" stopOpacity={0} />
              </linearGradient>

              <linearGradient id="minGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--cool)" stopOpacity={0.25} />
                <stop offset="100%" stopColor="var(--cool)" stopOpacity={0} />
              </linearGradient>

            </defs>

            <CartesianGrid
              strokeDasharray="3 3"
              stroke="var(--line)"
              vertical={false}
            />

            <XAxis
              dataKey="day"
              stroke="var(--ink-3)"
              tick={{ fill: "var(--ink-3)", fontSize: 12 }}
              axisLine={false}
              tickLine={false}
            />

            <YAxis
              stroke="var(--ink-3)"
              tick={{ fill: "var(--ink-3)", fontSize: 12 }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(value) => `${value}°`}
            />

            <Tooltip
              contentStyle={{
                backgroundColor: "var(--surface)",
                border: "1px solid var(--line)",
                borderRadius: "12px",
                color: "var(--ink)"
              }}
              formatter={(value, name) => [
                `${value}°${unit}`,
                name === "maxTemp" ? "Maximum" : "Minimum"
              ]}
            />

            <Area
              type="monotone"
              dataKey="maxTemp"
              name="maxTemp"
              stroke="var(--warm)"
              strokeWidth={3}
              fill="url(#maxGradient)"
              activeDot={{ r: 6 }}
            />

            <Area
              type="monotone"
              dataKey="minTemp"
              name="minTemp"
              stroke="var(--cool)"
              strokeWidth={3}
              fill="url(#minGradient)"
              activeDot={{ r: 6 }}
            />

          </AreaChart>

        </ResponsiveContainer>

      </div>

    </div>
  )
}

export default WeatherChart