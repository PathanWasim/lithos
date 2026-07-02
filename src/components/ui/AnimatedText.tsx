import { useMemo } from 'react'
import { motion, type Variants } from 'framer-motion'
import { useInView } from '@/hooks/useInView'
import { useReducedMotion } from '@/hooks/useMediaQuery'
import { cn } from '@/lib/utils'

type AnimationType = 'words' | 'chars' | 'lines' | 'blur'

interface AnimatedTextProps {
  text: string
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span'
  type?: AnimationType
  delay?: number
  stagger?: number
  className?: string
  once?: boolean
}

const EASE = [0.25, 0.4, 0.25, 1] as [number, number, number, number]

const wordVariants: Variants = {
  hidden: { opacity: 0, y: 24, filter: 'blur(8px)' },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { delay: i * 0.05, duration: 0.7, ease: EASE },
  }),
}

const charVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.03, duration: 0.5, ease: EASE },
  }),
}

const blurVariants: Variants = {
  hidden: { opacity: 0, filter: 'blur(16px)' },
  visible: {
    opacity: 1,
    filter: 'blur(0px)',
    transition: { duration: 0.9, ease: EASE },
  },
}

export function AnimatedText({
  text,
  as: Tag = 'p',
  type = 'words',
  delay = 0,
  className,
  once = true,
}: AnimatedTextProps) {
  const { ref, inView } = useInView<HTMLDivElement>({ once })
  const prefersReduced = useReducedMotion()

  const words = useMemo(() => text.split(' '), [text])
  const chars = useMemo(() => text.split(''), [text])

  // Use a div wrapper for observation, then render Tag inside
  if (prefersReduced) {
    return (
      <div ref={ref}>
        <Tag className={className}>{text}</Tag>
      </div>
    )
  }

  if (type === 'blur') {
    return (
      <div ref={ref}>
        <motion.span
          variants={blurVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          style={{ transitionDelay: `${delay}s` }}
          className={cn('block', className)}
        >
          {text}
        </motion.span>
      </div>
    )
  }

  if (type === 'chars') {
    return (
      <div ref={ref}>
        <Tag className={cn('overflow-hidden', className)} aria-label={text}>
          {chars.map((char, i) => (
            <motion.span
              key={i}
              custom={i}
              variants={charVariants}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              style={{ display: 'inline-block', transitionDelay: `${delay}s` }}
              aria-hidden="true"
            >
              {char === ' ' ? ' ' : char}
            </motion.span>
          ))}
        </Tag>
      </div>
    )
  }

  // Default: words
  return (
    <div ref={ref}>
      <Tag className={cn('overflow-hidden', className)} aria-label={text}>
        {words.map((word, i) => (
          <motion.span
            key={i}
            custom={i}
            variants={wordVariants}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            style={{
              display: 'inline-block',
              marginRight: '0.25em',
              transitionDelay: `${delay}s`,
            }}
            aria-hidden="true"
          >
            {word}
          </motion.span>
        ))}
      </Tag>
    </div>
  )
}
