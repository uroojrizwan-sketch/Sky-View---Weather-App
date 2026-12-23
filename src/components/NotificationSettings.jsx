import React, { useContext } from 'react'
import { SettingsContext } from '../context/SettingsContext'
import useNotifications from '../hooks/useNotifications'

const NotificationSettings = () => {
  const { preferences, updateSettings } = useContext(SettingsContext)
  const { enabled, sendNow, needsPermission, allow, state } = useNotifications()

  if (!enabled) return null

  const times = [
    ['morningTime', "Today's forecast at"],
    ['eveningTime', "Tomorrow's forecast at"]
  ]

  return (
    <div className="mt-4 flex flex-col gap-4">
      <div className="flex flex-wrap gap-4">
        {times.map(([key, label]) => (
          <label key={key} className="text-sm text-ink-2 flex flex-col gap-1">
            {label}
            <input
              type="time"
              value={preferences[key]}
              onChange={(e) => e.target.value && updateSettings({ [key]: e.target.value })}
              className="field px-4 py-2 bg-surface-2!"
            />
          </label>
        ))}
      </div>

      <div className="flex flex-wrap gap-3">
        {needsPermission && (
          <button type="button" onClick={allow} className="px-5 py-2.5 rounded-full font-semibold bg-accent-solid text-white">
            Allow notifications
          </button>
        )}
        <button type="button" onClick={() => sendNow('today')} className="px-5 py-2.5 rounded-full font-semibold border border-line bg-surface-2 hover:border-accent">
          Send today's forecast
        </button>
        <button type="button" onClick={() => sendNow('tomorrow')} className="px-5 py-2.5 rounded-full font-semibold border border-line bg-surface-2 hover:border-accent">
          Send tomorrow's forecast
        </button>
      </div>

      <p className="text-sm text-ink-3">
        {state === 'denied' && 'Your browser is blocking notifications for this site. '}
        Times follow the city's clock. Keep SkyView open or in the background to receive updates on time.
      </p>
    </div>
  )
}

export default NotificationSettings
