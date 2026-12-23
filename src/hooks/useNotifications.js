import { useContext, useEffect, useState } from 'react'
import { SettingsContext } from '../context/SettingsContext'
import { WeatherContext } from '../context/WeatherContext'
import { PERMISSION_EVENT, askPermission, permission, sendSystem, toast } from '../utils/notify'
import { getBriefing, dueBriefing } from '../utils/briefing'

export default function useNotifications() {
  const { preferences, updateSettings } = useContext(SettingsContext)
  const { weather } = useContext(WeatherContext)
  const [state, setState] = useState(permission)

  useEffect(() => {
    const sync = () => setState(permission())
    window.addEventListener(PERMISSION_EVENT, sync)
    return () => window.removeEventListener(PERMISSION_EVENT, sync)
  }, [])

  // Sends the most relevant forecast straight away
  const sendNow = (kind) => {
    if (!weather) return toast('Forecast still loading', 'Try again in a moment.')
    const due = kind || (dueBriefing(weather.current.time.slice(11, 16), preferences.morningTime, preferences.eveningTime) === 'tomorrow' ? 'tomorrow' : 'today')
    const { title, body } = getBriefing(weather, due)
    toast(title, body)
    sendSystem(title, body, `skyview-${due}`)
  }

  const allow = async () => {
    const result = await askPermission()
    if (result === 'granted') sendNow()
    else toast('Notifications are blocked', 'Allow notifications for this site in your browser settings. Forecasts will still appear inside SkyView.')
  }

  const enabled = preferences.notifications
  const needsPermission = enabled && state === 'default'

  const toggle = () => {
    if (needsPermission) return allow()
    updateSettings({ notifications: !enabled })
    if (enabled) return toast('Notifications off', 'You will not get forecast updates.')
    if (state === 'granted') sendNow()
    else if (state === 'default') allow()
    else toast('Notifications on', 'This browser is blocking pop-up notifications, so forecasts will appear inside SkyView.')
  }

  return { enabled, state, needsPermission, toggle, allow, sendNow }
}
