import { useEffect, useState } from 'react'

/**
 * Returns true if the media query matches.
 * SSR-safe — returns false during server rendering.
 */
export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(() => {
    if (typeof window === 'undefined') return false
    return window.matchMedia(query).matches
  })

  useEffect(() => {
    if (typeof window === 'undefined') return

    const mediaQuery = window.matchMedia(query)
    setMatches(mediaQuery.matches)

    const listener = (e: MediaQueryListEvent) => setMatches(e.matches)
    mediaQuery.addEventListener('change', listener)
    return () => mediaQuery.removeEventListener('change', listener)
  }, [query])

  return matches
}

export const useMobile = () => useMediaQuery('(max-width: 768px)')
export const useTablet = () => useMediaQuery('(max-width: 1024px)')
export const useReducedMotion = () =>
  useMediaQuery('(prefers-reduced-motion: reduce)')
