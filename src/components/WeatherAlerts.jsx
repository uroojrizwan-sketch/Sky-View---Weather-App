import React, { useContext } from 'react'
import { TriangleAlert, Sparkles, BellRing, CalendarDays } from 'lucide-react'
import { WeatherContext } from '../context/WeatherContext'
import useNotifications from '../hooks/useNotifications'
import { getAdvice } from '../utils/advice'
import { getBriefing } from '../utils/briefing'

const WeatherAlerts = () => {
  const { weather, loading, error } = useContext(WeatherContext)
  const { needsPermission, allow } = useNotifications()

  if (!weather || loading || error) return null

  const notes = getAdvice(weather, weather.unit)
  const tomorrow = getBriefing(weather, 'tomorrow')

  return (
    <section className="flex flex-col gap-2" aria-label="Weather advice">
      {notes.map(note => (
        <div key={note.id} className={`flex items-center gap-3 rounded-2xl px-4 py-3 border ${note.alert ? 'border-warm/40 bg-warm/10' : 'border-line bg-surface'}`}>
          {note.alert
            ? <TriangleAlert size={18} className="text-warm shrink-0" />
            : <Sparkles size={18} className="text-accent shrink-0" />}
          <p className="text-sm font-medium">{note.text}</p>
        </div>
      ))}

      <div className="flex items-start gap-3 rounded-2xl px-4 py-3 border border-line bg-surface">
        <CalendarDays size={18} className="text-violet shrink-0 mt-0.5" />
        <p className="text-sm font-medium">
          <span className="font-bold">Tomorrow: </span>
          {tomorrow.body}
        </p>
      </div>

      {needsPermission && (
        <button type="button" onClick={allow} className="flex items-center gap-2 text-sm font-semibold text-accent px-1 py-1">
          <BellRing size={16} />
          Turn on phone and computer notifications
        </button>
      )}
    </section>
  )
}

export default WeatherAlerts
