import type { ReactNode } from 'react'
import { motion, type Variants } from 'framer-motion'
import { useInView } from '@/hooks/useInView'
import { cn } from '@/lib/utils'

interface SectionHeaderProps {
  eyebrow?: string
  title: string
  titleItalic?: string
  description?: string
  align?: 'left' | 'center'
  className?: string
  action?: ReactNode
}

export function SectionHeader({
  eyebrow,
  title,
  titleItalic,
  description,
  align = 'center',
  className,
  action,
}: SectionHeaderProps) {
  const { ref, inView } = useInView()

  const EASE = [0.25, 0.4, 0.25, 1] as [number, number, number, number]

  const containerVariants: Variants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12 } },
  }

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 24, filter: 'blur(8px)' },
    visible: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: { duration: 0.7, ease: EASE },
    },
  }

  return (
    <motion.div
      ref={ref as React.RefObject<HTMLDivElement>}
      variants={containerVariants}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      className={cn(
        'flex flex-col gap-4',
        align === 'center' && 'items-center text-center',
        align === 'left' && 'items-start text-left',
        className,
      )}
    >
      {eyebrow && (
        <motion.div variants={itemVariants} className="flex items-center gap-3">
          <span className="block w-6 h-px bg-[#E8702A]" />
          <span className="text-[#E8702A] text-xs font-semibold uppercase tracking-[0.2em]">
            {eyebrow}
          </span>
          <span className="block w-6 h-px bg-[#E8702A]" />
        </motion.div>
      )}

      <motion.h2
        variants={itemVariants}
        className="text-4xl md:text-5xl lg:text-6xl font-light text-white tracking-tight leading-[1.1]"
      >
        {title}
        {titleItalic && (
          <em className="font-serif not-italic text-[#E8702A] ml-3">
            {titleItalic}
          </em>
        )}
      </motion.h2>

      {description && (
        <motion.p
          variants={itemVariants}
          className={cn(
            'text-white/60 text-lg leading-relaxed',
            align === 'center' && 'max-w-2xl',
          )}
        >
          {description}
        </motion.p>
      )}

      {action && <motion.div variants={itemVariants}>{action}</motion.div>}
    </motion.div>
  )
}
