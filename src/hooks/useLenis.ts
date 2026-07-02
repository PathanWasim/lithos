import { useContext } from 'react'
import { LenisContext } from '@/contexts/LenisContext'
import type { LenisContextType } from '@/contexts/LenisContext'

/**
 * Access the Lenis smooth scroll instance.
 * Must be used within <LenisProvider>.
 */
export function useLenis(): LenisContextType {
  const context = useContext(LenisContext)
  if (!context) {
    throw new Error('useLenis must be used within a LenisProvider')
  }
  return context
}
