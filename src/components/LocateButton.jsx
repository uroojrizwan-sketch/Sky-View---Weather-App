import React, { useContext, useState } from 'react'
import { LocateFixed, Loader2 } from 'lucide-react'
import { SettingsContext } from '../context/SettingsContext'

const LocateButton = () => {
  const { updateSettings } = useContext(SettingsContext)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  const fail = (message) => {
    setBusy(false)
    setError(message)
    setTimeout(() => setError(''), 5000)
  }

  const locate = () => {
    if (!navigator.geolocation) return fail('This browser cannot share your location.')
    setBusy(true)
    setError('')

    navigator.geolocation.getCurrentPosition(
      async ({ coords }) => {
        const latitude = Number(coords.latitude.toFixed(3))
        const longitude = Number(coords.longitude.toFixed(3))
        let name = 'My location'
        let country = ''

        // Turn coordinates into a town name. Weather still works if this fails.
        try {
          const response = await fetch(
            `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}&localityLanguage=en`
          )
          if (response.ok) {
            const data = await response.json()
            name = data.city || data.locality || name
            country = data.countryName || ''
          }
        } catch {
          // keep the fallback name
        }

        updateSettings({ city: name, place: { name, country, latitude, longitude } })
        setBusy(false)
      },
      (err) => fail(err.code === 1
        ? 'Location is blocked. Allow it in your browser settings.'
        : 'Your location could not be found. Try searching instead.'),
      { timeout: 10000, maximumAge: 300000 }
    )
  }

  return (
    <div className="relative">
      <button type="button" onClick={locate} disabled={busy} className="icon-btn w-11! h-11! text-accent!" aria-label="Use my location" title="Use my location">
        {busy ? <Loader2 size={19} className="animate-spin" /> : <LocateFixed size={19} />}
      </button>
      {error && (
        <p role="alert" className="absolute left-0 sm:left-auto sm:right-0 top-full mt-2 w-60 z-50 panel rounded-2xl! p-3 text-sm text-danger">
          {error}
        </p>
      )}
    </div>
  )
}

export default LocateButton
