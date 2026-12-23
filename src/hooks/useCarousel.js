import { useCallback, useEffect, useState } from 'react'

// Horizontal paging for the forecast strips.
// Arrow state follows the real scroll position, so it works at any screen width.
export default function useCarousel() {
  const [node, setNode] = useState(null)
  const [edges, setEdges] = useState({ prev: false, next: false })

  const update = useCallback(() => {
    if (!node) return
    const prev = node.scrollLeft > 4
    const next = node.scrollLeft + node.clientWidth < node.scrollWidth - 4
    setEdges(old => (old.prev === prev && old.next === next ? old : { prev, next }))
  }, [node])

  useEffect(() => {
    if (!node) return
    const observer = new ResizeObserver(update)
    observer.observe(node)
    node.addEventListener('scroll', update, { passive: true })
    return () => {
      observer.disconnect()
      node.removeEventListener('scroll', update)
    }
  }, [node, update])

  const scroll = (direction) => {
    node?.scrollBy({ left: direction * node.clientWidth, behavior: 'smooth' })
  }

  return {
    ref: setNode,
    canPrev: edges.prev,
    canNext: edges.next,
    scrollPrev: () => scroll(-1),
    scrollNext: () => scroll(1)
  }
}
