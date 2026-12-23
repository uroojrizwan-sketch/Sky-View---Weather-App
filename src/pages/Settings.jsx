import React, { useContext } from 'react'
import {
  Bell,
  BellOff,
  Settings as SettingsIcon,
  Thermometer,
  Sun,
  Moon,
  MapPin
} from 'lucide-react'
import { SettingsContext } from '../context/SettingsContext'
import useNotifications from '../hooks/useNotifications'
import NotificationSettings from '../components/NotificationSettings'
const Settings = () => {
  const { preferences, updateSettings } = useContext(SettingsContext)
  const notify = useNotifications()
  return (
    <div className="w-full max-w-3xl space-y-4">
      <div>
        <div className="flex items-center gap-3">
          <SettingsIcon size={28} className="text-accent" />

          <h1 className="page-title">
            Settings
          </h1>
        </div>

        <p className="text-ink-3 mt-1">
          Manage your application preferences.
        </p>
      </div>

      <div className="panel p-5 sm:p-6">

        <div className="flex items-center gap-4 mb-5">
          <div className="w-12 h-12 rounded-full bg-accent-soft flex shrink-0 items-center justify-center">
            <Thermometer size={23} className="text-accent" />
          </div>

          <div>
            <h2 className="text-lg font-semibold">
              Temperature Scale
            </h2>

            <p className="text-sm text-ink-3 mt-1">
              Choose your preferred temperature unit.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-3">

          <button
            onClick={() => updateSettings({ temperature: 'C' })}
            className={`px-5 py-3 rounded-full font-semibold border transition ${
              preferences.temperature === 'C'
                ? 'bg-accent-solid border-accent-solid text-white'
                : 'bg-surface-2 border-line text-ink-2 hover:border-accent'
            }`}
          >
            Celsius (°C)
          </button>

          <button
            onClick={() => updateSettings({ temperature: 'F' })}
            className={`px-5 py-3 rounded-full font-semibold border transition ${
              preferences.temperature === 'F'
                ? 'bg-accent-solid border-accent-solid text-white'
                : 'bg-surface-2 border-line text-ink-2 hover:border-accent'
            }`}
          >
            Fahrenheit (°F)
          </button>

        </div>
      </div>

      {/* Theme Settings */}
      <div className="panel p-5 sm:p-6">

        <div className="flex items-center gap-4 mb-5">
          <div className="w-12 h-12 rounded-full bg-accent-soft flex shrink-0 items-center justify-center">
            {preferences.theme === 'Dark'
              ? <Moon size={23} className="text-accent" />
              : <Sun size={23} className="text-sun" />
            }
          </div>

          <div>
            <h2 className="text-lg font-semibold">
              Appearance
            </h2>

            <p className="text-sm text-ink-3 mt-1">
              Choose between dark and light mode.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-3">

          <button
            onClick={() => updateSettings({ theme: 'Dark' })}
            className={`flex items-center gap-2 px-5 py-3 rounded-full font-semibold border transition ${
              preferences.theme === 'Dark'
                ? 'bg-accent-solid border-accent-solid text-white'
                : 'bg-surface-2 border-line text-ink-2 hover:border-accent'
            }`}
          >
            <Moon size={18} />
            Dark Mode
          </button>

          <button
            onClick={() => updateSettings({ theme: 'Light' })}
            className={`flex items-center gap-2 px-5 py-3 rounded-full font-semibold border transition ${
              preferences.theme === 'Light'
                ? 'bg-accent-solid border-accent-solid text-white'
                : 'bg-surface-2 border-line text-ink-2 hover:border-accent'
            }`}
          >
            <Sun size={18} />
            Light Mode
          </button>

        </div>
      </div>

      {/* Notification Settings */}
      <div className="panel p-5 sm:p-6">

        <div className="flex flex-wrap items-center justify-between gap-4">

          <div className="flex items-center gap-4">

            <div className="w-12 h-12 rounded-full bg-accent-soft flex shrink-0 items-center justify-center">
              {preferences.notifications
                ? <Bell size={23} className="text-accent" />
                : <BellOff size={23} className="text-ink-3" />
              }
            </div>

            <div>
              <h2 className="text-lg font-semibold">
                Notifications
              </h2>

              <p className="text-sm text-ink-3 mt-1">
                Enable or mute weather notifications.
              </p>
            </div>

          </div>

          <button
            type="button"
            role="switch"
            aria-checked={preferences.notifications}
            onClick={notify.toggle}
            className={`relative w-14 h-7 shrink-0 rounded-full transition-colors duration-300 ${
              preferences.notifications
                ? 'bg-accent-solid'
                : 'bg-ink-3'
            }`}
            aria-label="Toggle notifications"
          >
            <span
              className={`absolute top-1 w-5 h-5 rounded-full bg-white shadow transition-all duration-300 ${
                preferences.notifications
                  ? 'left-8'
                  : 'left-1'
              }`}
            />
          </button>

        </div>

        <div className="mt-5 pt-4 border-t border-line">
          <p className={`text-sm font-medium ${
            preferences.notifications
              ? 'text-good'
              : 'text-ink-3'
          }`}>
            {preferences.notifications
              ? 'Notifications are enabled.'
              : 'Notifications are currently muted.'
            }
          </p>
          <NotificationSettings />
        </div>

      </div>

      {/* Location Settings */}
      <div className="panel p-5 sm:p-6">

        <div className="flex items-center gap-4 mb-4">
          <div className="w-12 h-12 rounded-full bg-accent-soft flex shrink-0 items-center justify-center">
            <MapPin size={23} className="text-accent" />
          </div>

          <div>
            <h2 className="text-lg font-semibold">
              Default Location
            </h2>

            <p className="text-sm text-ink-3 mt-1">
              Your preferred weather location.
            </p>
          </div>
        </div>

        <input
          type="text"
          value={preferences.city}
          onChange={(e) => updateSettings({ city: e.target.value, place: null })}
          placeholder="Enter city name"
          className="field w-full sm:max-w-sm px-5 py-3 bg-surface-2!"
        />

      </div>

    </div>
  )
}

export default Settings
