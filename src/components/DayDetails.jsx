import React from 'react'
import { X } from 'lucide-react'
import { ResponsiveContainer, ComposedChart, Area, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts'
import { formatClock, formatHour } from '../utils/time'
import { tooltipStyle, axisTick } from '../utils/chartStyle'

const DayDetails = ({ weather, index, title, unit, onClose }) => {
  const { hourly, daily } = weather
  const date = daily.time[index]

  const data = hourly.time
    .map((time, i) => ({ time, i }))
    .filter(({ time }) => time.startsWith(date))
    .map(({ time, i }) => ({
      hour: formatHour(time),
      temp: Math.round(hourly.temperature_2m[i]),
      rain: hourly.precipitation_probability?.[i] ?? 0
    }))

  const facts = [
    ['Sunrise', formatClock(daily.sunrise[index])],
    ['Sunset', formatClock(daily.sunset[index])],
    ['UV index', daily.uv_index_max[index] ?? '--'],
    ['Total rain', `${daily.precipitation_sum[index] ?? 0} mm`],
    ['Max wind', `${Math.round(daily.wind_speed_10m_max[index])} km/h`]
  ]

  return (
    <div className="mt-4 rounded-2xl bg-surface-2 p-4 sm:p-5">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h3 className="font-semibold text-lg">{title} in detail</h3>
          <p className="text-xs text-ink-3">Line: temperature. Bars: chance of rain.</p>
        </div>
        <button type="button" onClick={onClose} className="icon-btn" aria-label="Close day details">
          <X size={18} />
        </button>
      </div>

      <div className="h-52 mt-3">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={data} margin={{ top: 8, right: 0, left: -20, bottom: 0 }}>
            <CartesianGrid stroke="var(--line)" vertical={false} />
            <XAxis dataKey="hour" tick={axisTick} axisLine={false} tickLine={false} minTickGap={24} />
            <YAxis yAxisId="temp" tick={axisTick} axisLine={false} tickLine={false} tickFormatter={v => `${v}°`} />
            <YAxis yAxisId="rain" orientation="right" domain={[0, 100]} hide />
            <Tooltip contentStyle={tooltipStyle} formatter={(value, name) => name === 'temp' ? [`${value}°${unit}`, 'Temperature'] : [`${value}%`, 'Chance of rain']} />
            <Bar yAxisId="rain" dataKey="rain" fill="var(--cool)" fillOpacity={0.3} radius={[4, 4, 0, 0]} />
            <Area yAxisId="temp" type="monotone" dataKey="temp" stroke="var(--warm)" strokeWidth={3} fill="var(--warm)" fillOpacity={0.12} />
          </ComposedChart>
        </ResponsiveContainer>
      </div>

      <dl className="grid grid-cols-2 sm:grid-cols-5 gap-3 mt-4">
        {facts.map(([label, value]) => (
          <div key={label}>
            <dt className="text-xs text-ink-3">{label}</dt>
            <dd className="font-bold">{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}

export default DayDetails
