import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

type Variant = 'primary' | 'secondary' | 'ghost' | 'outline'
type Size = 'sm' | 'md' | 'lg'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  size?: Size
  children: ReactNode
  icon?: ReactNode
  iconPosition?: 'left' | 'right'
  loading?: boolean
  asChild?: boolean
}

const variantClasses: Record<Variant, string> = {
  primary:
    'bg-[#E8702A] text-white hover:bg-[#f07d35] shadow-[0_0_30px_rgba(232,112,42,0.3)] hover:shadow-[0_0_40px_rgba(232,112,42,0.5)]',
  secondary:
    'bg-white/8 text-white hover:bg-white/12 border border-white/10',
  ghost:
    'text-white/72 hover:text-white hover:bg-white/6',
  outline:
    'border border-[#E8702A]/60 text-[#E8702A] hover:bg-[#E8702A]/10',
}

const sizeClasses: Record<Size, string> = {
  sm: 'px-4 py-2 text-sm rounded-xl gap-1.5',
  md: 'px-6 py-3 text-sm rounded-2xl gap-2',
  lg: 'px-8 py-4 text-base rounded-2xl gap-2.5',
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'primary',
      size = 'md',
      children,
      icon,
      iconPosition = 'right',
      loading = false,
      className,
      disabled,
      ...props
    },
    ref,
  ) => {
    return (
      <motion.button
        ref={ref}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.97 }}
        transition={{ type: 'spring', stiffness: 400, damping: 25 }}
        className={cn(
          'inline-flex items-center justify-center font-medium tracking-wide transition-all duration-200 cursor-pointer select-none',
          'focus-visible:outline-2 focus-visible:outline-[#E8702A] focus-visible:outline-offset-2',
          variantClasses[variant],
          sizeClasses[size],
          (disabled || loading) && 'opacity-50 pointer-events-none',
          className,
        )}
        disabled={disabled || loading}
        {...(props as React.ComponentPropsWithoutRef<typeof motion.button>)}
      >
        {loading ? (
          <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
        ) : (
          <>
            {icon && iconPosition === 'left' && (
              <span className="shrink-0">{icon}</span>
            )}
            <span>{children}</span>
            {icon && iconPosition === 'right' && (
              <span className="shrink-0">{icon}</span>
            )}
          </>
        )}
      </motion.button>
    )
  },
)

Button.displayName = 'Button'
