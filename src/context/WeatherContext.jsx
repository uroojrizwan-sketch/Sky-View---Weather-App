import React, {createContext,useCallback,useContext, useEffect, useRef, useState} from 'react'
import { SettingsContext } from './SettingsContext'
import { fetchWeatherByCity } from '../services/weatherService'
export const WeatherContext = createContext(null)
const WeatherProvider = ({ children }) => {
  const { preferences } = useContext(SettingsContext)
  const [weather, setWeather] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const latest = useRef(0)
  const [refreshing, setRefreshing] = useState(false)

  const fetchWeather = useCallback(async (signal, silent = false) => {
    const request = ++latest.current
    try {
      if (silent) setRefreshing(true)
      else {
        setLoading(true)
        setError(null)
      }

      const data = await fetchWeatherByCity(
        preferences.city,
        preferences.temperature,
        signal,
        preferences.place?.name === preferences.city ? preferences.place : undefined
      )

      // A newer request has started, so ignore this answer
      if (request !== latest.current) return
      setWeather(data)
      setError(null)
    } catch (err) {
      if (err.name !== 'AbortError' && !silent && request === latest.current) {
        setError(err.message || 'Something went wrong.')
      }
    } finally {
      if (request === latest.current && !signal?.aborted) {
        setRefreshing(false)
        setLoading(false)
      }
    }
  }, [preferences.city, preferences.temperature, preferences.place])

  useEffect(() => {
    const controller = new AbortController()

    fetchWeather(controller.signal)

    return () => {
      controller.abort()
    }
  }, [fetchWeather])

  const refreshWeather = useCallback(() => fetchWeather(undefined, true), [fetchWeather])

  return (
    <WeatherContext.Provider
      value={{
        weather,
        loading,
        error,
        refreshWeather,
        refreshing
      }}
    >
      {children}
    </WeatherContext.Provider>
  )
}

export default WeatherProvider
