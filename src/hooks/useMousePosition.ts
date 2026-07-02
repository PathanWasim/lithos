import { useEffect, useRef, useCallback } from 'react'

interface MousePositionOptions {
  /**
   * Update CSS custom properties on the document root for
   * zero-React-rerender spotlight effects.
   */
  updateCSSVars?: boolean
}

/**
 * Tracks mouse position. When updateCSSVars is true, writes
 * --mouse-x and --mouse-y to the root element as percentage values,
 * enabling CSS-based spotlight effects with zero React re-renders.
 */
export function useMousePosition({ updateCSSVars = false }: MousePositionOptions = {}) {
  const positionRef = useRef({ x: 0, y: 0 })

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth) * 100
      const y = (e.clientY / window.innerHeight) * 100
      positionRef.current = { x, y }

      if (updateCSSVars) {
        document.documentElement.style.setProperty('--mouse-x', `${x}%`)
        document.documentElement.style.setProperty('--mouse-y', `${y}%`)
      }
    },
    [updateCSSVars],
  )

  useEffect(() => {
    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [handleMouseMove])

  return positionRef
}
