import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

type Variant = 'default' | 'accent' | 'outline' | 'glass'

interface BadgeProps {
  children: ReactNode
  variant?: Variant
  className?: string
}

const variantClasses: Record<Variant, string> = {
  default: 'bg-white/8 text-white/72 border border-white/10',
  accent: 'bg-[#E8702A]/15 text-[#E8702A] border border-[#E8702A]/30',
  outline: 'border border-white/20 text-white/60',
  glass: 'bg-white/6 backdrop-blur-md text-white/72 border border-white/10',
}

export function Badge({ children, variant = 'default', className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-medium tracking-wide',
        variantClasses[variant],
        className,
      )}
    >
      {children}
    </span>
  )
}
