// Remembers which notifications were already sent. Shared by the page and the service worker.
const STORE = 'skyview-data'

export const readJSON = async (name) => {
  try {
    if (typeof caches !== 'undefined') {
      const hit = await (await caches.open(STORE)).match(`/__skyview/${name}`)
      return hit ? await hit.json() : null
    }
    return JSON.parse(localStorage.getItem(`skyview:${name}`))
  } catch {
    return null
  }
}

export const writeJSON = async (name, value) => {
  try {
    if (typeof caches !== 'undefined') {
      await (await caches.open(STORE)).put(`/__skyview/${name}`, new Response(JSON.stringify(value)))
    } else {
      localStorage.setItem(`skyview:${name}`, JSON.stringify(value))
    }
  } catch {
    // Storage can be unavailable in private windows
  }
}

// True the first time a key is seen. Calls run one at a time so none are lost.
let queue = Promise.resolve()
export const claim = (key) => {
  const result = queue.then(async () => {
    const sent = (await readJSON('sent')) || []
    if (sent.includes(key)) return false
    await writeJSON('sent', [...sent, key].slice(-60))
    return true
  })
  queue = result.catch(() => {})
  return result
}
