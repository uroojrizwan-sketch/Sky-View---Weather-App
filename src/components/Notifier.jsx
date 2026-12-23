import React, { useContext, useEffect, useState } from 'react'
import { BellRing, X } from 'lucide-react'
import { SettingsContext } from '../context/SettingsContext'
import { WeatherContext } from '../context/WeatherContext'
import useNotifications from '../hooks/useNotifications'
import { TOAST_EVENT, sendSystem, toast } from '../utils/notify'
import { getBriefing, dueBriefing } from '../utils/briefing'
import { claim, writeJSON } from '../utils/sentLog'
import { getAdvice } from '../utils/advice'

const REFRESH_MS = 15 * 60 * 1000

// Lives in the layout: keeps the forecast fresh, sends updates and shows them on screen.
const Notifier = () => {
  const { preferences } = useContext(SettingsContext)
  const { weather, loading, refreshWeather } = useContext(WeatherContext)
  const { state } = useNotifications()
  const [messages, setMessages] = useState([])
  const { notifications, morningTime, eveningTime } = preferences

  useEffect(() => {
    const add = (event) => setMessages(list => [...list.filter(m => m.title !== event.detail.title && m.title !== 'Notifications off'), event.detail].slice(-3))
    window.addEventListener(TOAST_EVENT, add)
    return () => window.removeEventListener(TOAST_EVENT, add)
  }, [])

  // Messages close on their own after a while
  useEffect(() => {
    if (!messages.length) return
    const timer = setTimeout(() => setMessages(list => list.slice(1)), 12000)
    return () => clearTimeout(timer)
  }, [messages])

  // Fetch new data regularly, and when the user comes back to the tab
  useEffect(() => {
    let last = Date.now()
    const refresh = () => {
      last = Date.now()
      refreshWeather()
    }
    const timer = setInterval(refresh, REFRESH_MS)
    const onVisible = () => {
      if (document.visibilityState === 'visible' && Date.now() - last > REFRESH_MS) refresh()
    }
    document.addEventListener('visibilitychange', onVisible)
    return () => {
      clearInterval(timer)
      document.removeEventListener('visibilitychange', onVisible)
    }
  }, [refreshWeather])

  // Morning forecast, evening forecast for tomorrow, and weather warnings
  useEffect(() => {
    if (!notifications || loading || !weather) return
    const city = weather.location.name
    const today = weather.daily.time[0]

    const deliver = async (key, title, body, tag) => {
      if (!(await claim(key))) return
      toast(title, body)
      sendSystem(title, body, tag)
    }

    const kind = dueBriefing(weather.current.time.slice(11, 16), morningTime, eveningTime)
    if (kind) {
      const { title, body } = getBriefing(weather, kind)
      deliver(`${city}:${today}:${kind}`, title, body, `skyview-${kind}`)
    }

    const alerts = getAdvice(weather, weather.unit).filter(note => note.alert)
    alerts.forEach(note => deliver(`${city}:${today}:${note.id}`, `⚠️ Weather alert for ${city}`, note.text, `skyview-${note.id}`))
  }, [weather, loading, notifications, morningTime, eveningTime])

  // Settings for the background check (installed app, supported browsers only)
  useEffect(() => {
    if (!weather) return
    writeJSON('config', {
      enabled: notifications,
      morningTime,
      eveningTime,
      unit: weather.unit,
      city: weather.location.name,
      place: weather.location
    })
    if (!notifications || state !== 'granted') return
    navigator.serviceWorker?.getRegistration()
      .then(registration => registration?.periodicSync?.register('skyview-briefing', { minInterval: 3 * 60 * 60 * 1000 }))
      .catch(() => {})
  }, [weather, notifications, morningTime, eveningTime, state])

  return (
    <div className="fixed z-[1100] right-3 left-3 sm:left-auto sm:w-96 bottom-3 flex flex-col gap-2 pointer-events-none" role="status" aria-live="polite">
      {messages.map(message => (
        <div key={message.id} className="toast panel rounded-2xl! p-4 flex gap-3 pointer-events-auto">
          <BellRing size={20} className="text-accent shrink-0 mt-0.5" />
          <div className="min-w-0 flex-1">
            <p className="font-bold text-sm">{message.title}</p>
            <p className="text-sm text-ink-2 mt-0.5">{message.body}</p>
          </div>
          <button type="button" onClick={() => setMessages(list => list.filter(m => m.id !== message.id))} className="self-start text-ink-3 hover:text-ink" aria-label="Dismiss">
            <X size={16} />
          </button>
        </div>
      ))}
    </div>
  )
}

export default Notifier
