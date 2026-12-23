export const PERMISSION_EVENT = 'skyview-permission'
export const TOAST_EVENT = 'skyview-toast'

export const permission = () =>
  typeof Notification === 'undefined' ? 'unsupported' : Notification.permission

export const askPermission = async () => {
  if (permission() === 'unsupported') return 'unsupported'
  const result = await Notification.requestPermission()
  window.dispatchEvent(new Event(PERMISSION_EVENT))
  return result
}

// Message shown inside the app
export const toast = (title, body) =>
  window.dispatchEvent(new CustomEvent(TOAST_EVENT, { detail: { title, body, id: Date.now() + title } }))

// Notification shown by the phone or computer
export const sendSystem = async (title, body, tag) => {
  if (permission() !== 'granted') return false
  const options = { body, tag, icon: '/icon-192.png', badge: '/icon-192.png' }
  try {
    const registration = await navigator.serviceWorker?.getRegistration()
    if (registration?.active) await registration.showNotification(title, options)
    else new Notification(title, options)
    return true
  } catch {
    return false
  }
}
