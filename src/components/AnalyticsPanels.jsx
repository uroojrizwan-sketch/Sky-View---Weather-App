import React from 'react'
import { CloudRain, CloudSun, Droplets } from 'lucide-react'
import { ResponsiveContainer, BarChart, Bar, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts'
import { currentHourIndex, formatHour } from '../utils/time'
import { tooltipStyle, axisTick } from '../utils/chartStyle'

const dayName = (date, i) => i === 0 ? 'Today' : new Date(`${date}T12:00:00`).toLocaleDateString('en-US', { weekday: 'short' })

const Panel = ({ icon: Icon, color, title, sub, children }) => (
  <section className="panel p-5 sm:p-6">
    <div className="flex items-center gap-3">
      <Icon className={color} size={24} />
      <div>
        <h2 className="panel-title">{title}</h2>
        <p className="panel-sub">{sub}</p>
      </div>
    </div>
    <div className="mt-4">{children}</div>
  </section>
)

const AnalyticsPanels = ({ weather, unit }) => {
  const { daily, hourly, current } = weather
  const days = daily.time.map((date, i) => ({
    day: dayName(date, i),
    rain: daily.precipitation_sum[i] ?? 0,
    max: daily.temperature_2m_max[i],
    min: daily.temperature_2m_min[i],
    wind: daily.wind_speed_10m_max[i]
  }))

  const start = currentHourIndex(hourly.time, current.time)
  const humidity = hourly.time.slice(start, start + 24).map((time, i) => ({
    hour: formatHour(time),
    value: hourly.relative_humidity_2m[start + i]
  }))

  const top = (field) => days.reduce((best, d) => d[field] > best[field] ? d : best)
  const wettest = top('rain')
  const insights = [
    ['Warmest day', `${top('max').day}, ${Math.round(top('max').max)}°${unit}`],
    ['Coldest night', (() => { const d = days.reduce((a, b) => b.min < a.min ? b : a); return `${d.day}, ${Math.round(d.min)}°${unit}` })()],
    ['Wettest day', wettest.rain > 0 ? `${wettest.day}, ${wettest.rain.toFixed(1)} mm` : 'No rain expected'],
    ['Windiest day', `${top('wind').day}, ${Math.round(top('wind').wind)} km/h`]
  ]

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
      <Panel icon={CloudRain} color="text-cool" title="Rainfall Analysis" sub="Expected rain each day (mm)">
        <div className="h-56">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={days} margin={{ top: 8, right: 0, left: -20, bottom: 0 }}>
              <CartesianGrid stroke="var(--line)" vertical={false} />
              <XAxis dataKey="day" tick={axisTick} axisLine={false} tickLine={false} />
              <YAxis tick={axisTick} axisLine={false} tickLine={false} domain={[0, max => Math.max(5, Math.ceil(max))]} />
              <Tooltip contentStyle={tooltipStyle} cursor={{ fill: 'var(--accent-soft)' }} formatter={v => [`${v} mm`, 'Rain']} />
              <Bar dataKey="rain" fill="var(--cool)" radius={[8, 8, 0, 0]} maxBarSize={36} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Panel>

      <Panel icon={Droplets} color="text-good" title="Humidity" sub="Next 24 hours (%)">
        <div className="h-56">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={humidity} margin={{ top: 8, right: 0, left: -20, bottom: 0 }}>
              <CartesianGrid stroke="var(--line)" vertical={false} />
              <XAxis dataKey="hour" tick={axisTick} axisLine={false} tickLine={false} minTickGap={28} />
              <YAxis tick={axisTick} axisLine={false} tickLine={false} domain={[0, 100]} />
              <Tooltip contentStyle={tooltipStyle} formatter={v => [`${v}%`, 'Humidity']} />
              <Area type="monotone" dataKey="value" stroke="var(--good)" strokeWidth={3} fill="var(--good)" fillOpacity={0.15} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </Panel>

      <div className="lg:col-span-2">
        <Panel icon={CloudSun} color="text-sun" title="Weather Insights" sub="What stands out this week">
          <dl className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
            {insights.map(([label, value]) => (
              <div key={label} className="rounded-2xl bg-surface-2 p-4">
                <dt className="text-sm text-ink-3">{label}</dt>
                <dd className="font-display text-xl font-semibold mt-1">{value}</dd>
              </div>
            ))}
          </dl>
        </Panel>
      </div>
    </div>
  )
}

export default AnalyticsPanels
