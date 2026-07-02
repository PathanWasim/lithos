import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform, type Variants } from 'framer-motion'
import { ArrowRight, Play, ChevronDown } from 'lucide-react'
import { useMousePosition } from '@/hooks/useMousePosition'
import { useReducedMotion } from '@/hooks/useMediaQuery'
import { Button } from '@/components/ui/Button'

const HERO_BG =
  'https://images.unsplash.com/photo-1540979388789-6cee28a1cdc9?w=2000&q=90'

export function Hero() {
  const containerRef = useRef<HTMLElement>(null)
  const prefersReduced = useReducedMotion()
  useMousePosition({ updateCSSVars: true })

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  })

  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.12])
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '20%'])
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  const EASE = [0.25, 0.4, 0.25, 1] as [number, number, number, number]

  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.15, delayChildren: 0.2 },
    },
  }

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 40, filter: 'blur(12px)' },
    visible: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: { duration: 0.9, ease: EASE },
    },
  }

  return (
    <section
      ref={containerRef}
      className="relative w-full h-[100dvh] min-h-[600px] overflow-hidden flex items-center"
      aria-label="Hero — LITHOS Geology Platform"
    >
      {/* Cursor spotlight */}
      <div className="cursor-spotlight" aria-hidden="true" />

      {/* Background with Ken Burns parallax */}
      <motion.div
        className="absolute inset-0"
        style={
          prefersReduced ? {} : { scale: imageScale, y: imageY }
        }
      >
        <img
          src={HERO_BG}
          alt="Ancient canyon rock formations"
          className="w-full h-full object-cover"
          loading="eager"
          fetchPriority="high"
        />
        {/* Multi-layer gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#050505]/90 via-[#050505]/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-[#050505]/30" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_50%,#050505_100%)]" />
      </motion.div>

      {/* Ambient gradient orbs */}
      <div aria-hidden="true">
        <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-[#E8702A]/6 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/3 right-1/4 w-64 h-64 bg-blue-500/4 rounded-full blur-3xl pointer-events-none" />
      </div>

      {/* Content */}
      <motion.div
        className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 pt-20"
        style={prefersReduced ? {} : { y: contentY, opacity }}
      >
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-4xl"
        >
          {/* Eyebrow */}
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center gap-3 mb-8"
          >
            <span className="h-px w-8 bg-[#E8702A]" />
            <span className="text-[#E8702A] text-xs font-semibold uppercase tracking-[0.25em]">
              4.6 Billion Years of History
            </span>
          </motion.div>

          {/* Main headline */}
          <motion.h1
            variants={itemVariants}
            className="text-6xl md:text-7xl lg:text-[clamp(4rem,8vw,7rem)] font-light leading-[1.0] tracking-tight text-white mb-6"
          >
            Earth's Ancient{' '}
            <br />
            <em className="font-serif not-italic text-[#E8702A]">
              Geological
            </em>{' '}
            <br />
            Wonders
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            variants={itemVariants}
            className="text-white/60 text-lg md:text-xl leading-relaxed max-w-xl mb-10"
          >
            An immersive journey through rock formations, mineral crystals, and
            the tectonic forces that sculpted our world over deep time.
          </motion.p>

          {/* CTA buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-start sm:items-center gap-4"
          >
            <Button
              variant="primary"
              size="lg"
              icon={<ArrowRight className="w-4 h-4" />}
            >
              <Link to="/explorer">Begin Exploring</Link>
            </Button>

            <button className="group flex items-center gap-3 text-white/60 hover:text-white transition-colors">
              <span className="flex items-center justify-center w-11 h-11 rounded-full border border-white/20 group-hover:border-white/40 transition-colors">
                <Play className="w-4 h-4 ml-0.5" fill="currentColor" />
              </span>
              <span className="text-sm font-medium">Watch Introduction</span>
            </button>
          </motion.div>

          {/* Stats row */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap items-center gap-x-8 gap-y-4 mt-16 pt-10 border-t border-white/8"
          >
            {[
              { value: '4,200+', label: 'Specimens' },
              { value: '147', label: 'Countries' },
              { value: '4.6 Ga', label: 'Years of History' },
              { value: '380+', label: 'Scientists' },
            ].map(({ value, label }) => (
              <div key={label} className="flex flex-col gap-1">
                <span className="text-2xl font-light text-white">{value}</span>
                <span className="text-white/40 text-xs uppercase tracking-wider">
                  {label}
                </span>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
        aria-hidden="true"
      >
        <span className="text-white/25 text-xs tracking-widest uppercase">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown className="w-4 h-4 text-white/25" />
        </motion.div>
      </motion.div>

      {/* Right floating indicator */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 2, duration: 0.8 }}
        className="absolute right-8 top-1/2 -translate-y-1/2 z-10 hidden lg:flex flex-col items-center gap-4"
        aria-hidden="true"
      >
        <div className="h-24 w-px bg-gradient-to-b from-transparent to-white/20" />
        <span
          className="text-white/20 text-xs tracking-[0.3em] uppercase"
          style={{ writingMode: 'vertical-lr' }}
        >
          Geological Platform
        </span>
        <div className="h-24 w-px bg-gradient-to-t from-transparent to-white/20" />
      </motion.div>
    </section>
  )
}
