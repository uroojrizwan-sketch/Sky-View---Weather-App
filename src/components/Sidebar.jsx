import React, { useContext } from 'react'
import { Link, NavLink } from 'react-router-dom'
import {
  CloudSun,
  LayoutDashboard,
  Map,
  ChartNoAxesCombined,
  MapPin,
  Settings,
  Thermometer,
  X
} from "lucide-react"
import { SettingsContext } from '../context/SettingsContext'
const Sidebar = ({ isOpen, onClose }) => {
  const { preferences, updateSettings } = useContext(SettingsContext)
  const navItems = [
    { name: "Dashboard", path: "/", icon: LayoutDashboard, end: true },
    { name: "Maps", path: "/maps", icon: Map },
    { name: "Charts", path: "/charts", icon: ChartNoAxesCombined },
    { name: "Saved Locations", path: "/favourites", icon: MapPin },
    { name: "Settings", path: "/settings", icon: Settings }
  ]

  const navStyle = ({ isActive }) =>
    `flex items-center gap-3 px-4 py-3 rounded-2xl transition-colors
    ${
      isActive
        ? "bg-accent-solid text-white shadow-lg shadow-accent-solid/25"
        : "text-ink-2 hover:bg-surface-2 hover:text-ink"
    }`

  const toggleTemperature = () => {
    updateSettings({
      temperature: preferences.temperature === 'C' ? 'F' : 'C'
    })
  }

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 bg-black/55 backdrop-blur-sm z-40 lg:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed top-0 bottom-0 left-0 z-50 w-64 h-screen overflow-y-auto no-scrollbar
          bg-surface border-r border-line p-5
          transform transition-transform duration-300 ease-in-out
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
          lg:translate-x-0 lg:sticky lg:self-start lg:shrink-0
        `}
      >

        {/* Logo + Close Button */}
        <div className="flex items-center justify-between mb-10">

          <Link to="/" onClick={onClose}>
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-linear-to-br from-[#0b57c4] to-[#4a9fe6] text-white flex items-center justify-center">
                <CloudSun size={26} />
              </div>

              <h1 className="font-display text-2xl font-semibold tracking-tight">
                SkyView
              </h1>
            </div>
          </Link>

          <button
            onClick={onClose}
            className="lg:hidden p-2 rounded-lg text-ink-2 hover:bg-surface-2"
            aria-label="Close sidebar"
          >
            <X size={22} />
          </button>

        </div>

        {/* Navigation */}
        <nav className="flex flex-col gap-1.5">

          {navItems.map((item) => {
            const Icon = item.icon

            return (
              <NavLink
                key={item.name}
                to={item.path}
                end={item.end}
                onClick={onClose}
                className={navStyle}
              >
                <Icon size={20} />
                <span className="font-semibold">{item.name}</span>
              </NavLink>
            )
          })}

          {/* Preferences */}
          <div className="my-4 border-t border-line" />

          <p className="px-4 pb-1 text-sm text-ink-3">
            Preferences
          </p>

          <button
            type="button"
            onClick={toggleTemperature}
            className="w-full flex items-center justify-between px-4 py-3 rounded-2xl text-ink-2 hover:bg-surface-2 hover:text-ink transition-colors"
            title="Click to change temperature unit"
          >
            <div className="flex items-center gap-3">
              <Thermometer size={20} />
              <span className="font-semibold">Temperature</span>
            </div>

            <span className="text-sm text-accent font-bold bg-accent-soft rounded-full px-2.5 py-0.5">
              °{preferences.temperature}
            </span>
          </button>

        </nav>
      </aside>
    </>
  )
}

export default Sidebar
