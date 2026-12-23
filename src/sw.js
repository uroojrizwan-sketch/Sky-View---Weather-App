import { fetchWeatherByCity } from './services/weatherService'
import { getBriefing, dueBriefing } from './utils/briefing'
import { readJSON, claim } from './utils/sentLog'

// Best effort updates while SkyView is closed. The browser decides how often this runs.
const sendBriefing = async () => {
  const config = await readJSON('config')
  if (!config?.enabled || Notification.permission !== 'granted') return

  const weather = await fetchWeatherByCity(config.city, config.unit, undefined, config.place)
  const kind = dueBriefing(weather.current.time.slice(11, 16), config.morningTime, config.eveningTime)
  if (!kind || !(await claim(`${weather.location.name}:${weather.daily.time[0]}:${kind}`))) return

  const { title, body } = getBriefing(weather, kind)
  await self.registration.showNotification(title, { body, tag: `skyview-${kind}`, icon: '/icon-192.png' })
}

self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()))

self.addEventListener('periodicsync', event => {
  if (event.tag === 'skyview-briefing') event.waitUntil(sendBriefing())
})

self.addEventListener('notificationclick', event => {
  event.notification.close()
  event.waitUntil(
    self.clients.matchAll({ type: 'window' }).then(windows =>
      windows.length ? windows[0].focus() : self.clients.openWindow('/')
    )
  )
})
