import React, { useContext } from 'react'
import {
  Bell,
  BellOff,
  Sun,
  Moon,
  MapPin,
  Menu
} from "lucide-react"
import SearchBar from './SearchBar'
import LocateButton from './LocateButton'
import { SettingsContext } from '../context/SettingsContext'
import useNotifications from '../hooks/useNotifications'
const Navbar = ({ onMenuClick }) => {
  const { preferences, updateSettings } = useContext(SettingsContext)
  const notify = useNotifications()
  const dark = preferences.theme === 'Dark'
  const bellLabel = notify.needsPermission
    ? "Allow notifications"
    : notify.enabled ? "Mute notifications" : "Unmute notifications"

  const unitButton = (value) =>
    `w-10 h-9 rounded-full text-sm font-bold transition-colors ${
      preferences.temperature === value
        ? "bg-accent-solid text-white"
        : "text-ink-3 hover:text-ink"
    }`

  return (
    <header className="w-full max-w-[1400px] mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-4 px-4 sm:px-6 lg:px-8 pt-5 pb-1">

      {/* Left Section */}
      <div className="flex items-center gap-3 min-w-0">

        <button
          onClick={onMenuClick}
          className="icon-btn lg:hidden shrink-0"
          aria-label="Open sidebar"
        >
          <Menu size={20} />
        </button>

        <div className="min-w-0">
          <h2 className="text-xl sm:text-2xl font-semibold tracking-tight">
            Weather Today
          </h2>

          <div className="flex items-center gap-1.5 text-sm text-ink-3">
            <MapPin size={14} className="text-accent shrink-0" />
            <span className="font-medium truncate">
              {preferences.city}
            </span>
          </div>
        </div>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-2 sm:gap-3 flex-wrap">

        <SearchBar />

        <LocateButton />

        {/* Temperature Unit */}
        <div className="flex items-center p-1 rounded-full bg-surface border border-line">
          <button
            onClick={() => updateSettings({ temperature: 'C' })}
            className={unitButton('C')}
          >
            °C
          </button>

          <button
            onClick={() => updateSettings({ temperature: 'F' })}
            className={unitButton('F')}
          >
            °F
          </button>
        </div>

        {/* Theme */}
        <button
          type="button"
          onClick={() => updateSettings({ theme: dark ? 'Light' : 'Dark' })}
          className="icon-btn w-11! h-11!"
          aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
          title={dark ? "Switch to light mode" : "Switch to dark mode"}
        >
          {dark ? <Sun size={19} className="text-sun" /> : <Moon size={19} className="text-accent" />}
        </button>

        {/* Notification Mute / Unmute */}
        <button
          type="button"
          onClick={notify.toggle}
          className={`icon-btn relative w-11! h-11! ${notify.enabled ? "text-accent!" : "text-ink-3!"}`}
          aria-label={bellLabel}
          aria-pressed={notify.enabled}
          title={bellLabel}
        >
          {notify.enabled ? <Bell size={19} /> : <BellOff size={19} />}

          {notify.enabled && (
            <span className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-love" />
          )}
        </button>

      </div>
    </header>
  )
}

export default Navbar
