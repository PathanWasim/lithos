import type { ReactNode, HTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

interface GlassPanelProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode
  intensity?: 'light' | 'medium' | 'strong'
  rounded?: 'lg' | 'xl' | '2xl' | '3xl'
  border?: boolean
  glow?: boolean
}

const intensityClasses = {
  light: 'bg-white/4 backdrop-blur-md',
  medium: 'bg-[#111]/60 backdrop-blur-xl',
  strong: 'bg-[#111]/85 backdrop-blur-2xl',
}

const roundedClasses = {
  lg: 'rounded-lg',
  xl: 'rounded-xl',
  '2xl': 'rounded-2xl',
  '3xl': 'rounded-3xl',
}

export function GlassPanel({
  children,
  intensity = 'medium',
  rounded = '2xl',
  border = true,
  glow = false,
  className,
  ...props
}: GlassPanelProps) {
  return (
    <div
      className={cn(
        intensityClasses[intensity],
        roundedClasses[rounded],
        border && 'border border-white/8',
        glow && 'shadow-[0_0_60px_rgba(232,112,42,0.08)]',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  )
}
