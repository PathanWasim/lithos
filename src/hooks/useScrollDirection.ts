import { useState, useEffect, useRef } from 'react'
import type { ScrollState } from '@/types'

/**
 * Tracks scroll direction and position.
 * Used for showing/hiding the navigation bar.
 */
export function useScrollDirection(threshold = 10): ScrollState {
  const [scrollState, setScrollState] = useState<ScrollState>({
    y: 0,
    direction: 'up',
    isAtTop: true,
  })
  const lastScrollY = useRef(0)
  const rafId = useRef<number>(0)
  const isMounted = useRef(true)

  useEffect(() => {
    isMounted.current = true

    const handleScroll = () => {
      if (rafId.current) return
      rafId.current = requestAnimationFrame(() => {
        if (!isMounted.current) return
        const currentY = window.scrollY
        const diff = currentY - lastScrollY.current

        if (Math.abs(diff) >= threshold) {
          setScrollState({
            y: currentY,
            direction: diff > 0 ? 'down' : 'up',
            isAtTop: currentY < 50,
          })
          lastScrollY.current = currentY
        }

        rafId.current = 0
      })
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => {
      isMounted.current = false
      window.removeEventListener('scroll', handleScroll)
      if (rafId.current) {
        cancelAnimationFrame(rafId.current)
        rafId.current = 0
      }
    }
  }, [threshold])

  return scrollState
}
