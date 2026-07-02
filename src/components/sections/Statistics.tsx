import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from '@/hooks/useInView'
import { STATISTICS } from '@/data/stats'
import { useReducedMotion } from '@/hooks/useMediaQuery'

function useCountUp(target: number, duration = 2000, shouldStart: boolean): number {
  const [count, setCount] = useState(0)
  const prefersReduced = useReducedMotion()

  useEffect(() => {
    if (!shouldStart) return
    if (prefersReduced) {
      setCount(target)
      return
    }

    const startTime = performance.now()
    const easeOut = (t: number) => 1 - Math.pow(1 - t, 3)

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime
      const progress = Math.min(elapsed / duration, 1)
      const easedProgress = easeOut(progress)

      setCount(Math.floor(easedProgress * target))

      if (progress < 1) {
        requestAnimationFrame(animate)
      } else {
        setCount(target)
      }
    }

    requestAnimationFrame(animate)
  }, [target, duration, shouldStart, prefersReduced])

  return count
}

function StatCard({ stat, index }: { stat: (typeof STATISTICS)[0]; index: number }) {
  const { ref, inView } = useInView({ threshold: 0.3 })
  const EASE = [0.25, 0.4, 0.25, 1] as [number, number, number, number]
  const numericValue = parseInt(stat.value.replace(/[^0-9]/g, ''), 10)
  const count = useCountUp(numericValue, 2200, inView)

  return (
    <motion.div
      ref={ref as React.RefObject<HTMLDivElement>}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.7,
        delay: index * 0.12,
        ease: EASE,
      }}
      className="relative p-8 rounded-3xl bg-[#111] border border-white/6 overflow-hidden group"
    >
      {/* Background glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#E8702A]/4 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      {/* Decorative line */}
      <div className="absolute top-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-[#E8702A]/30 to-transparent" />

      <div className="relative">
        <div className="text-5xl lg:text-6xl font-light text-white mb-2 tracking-tight">
          {stat.value.includes('.')
            ? `${(count / (numericValue / parseFloat(stat.value))).toFixed(1)}${stat.suffix ?? ''}`
            : `${count.toLocaleString()}${stat.suffix ? stat.suffix : ''}`}
        </div>
        <div className="text-[#E8702A] text-sm font-medium uppercase tracking-wider mb-3">
          {stat.label}
        </div>
        <p className="text-white/40 text-sm leading-relaxed">{stat.description}</p>
      </div>
    </motion.div>
  )
}

export function Statistics() {
  return (
    <section className="py-32 bg-[#050505]" aria-labelledby="stats-heading">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-[#E8702A] text-xs font-semibold uppercase tracking-[0.2em] block mb-4">
            By The Numbers
          </span>
          <h2 className="text-4xl md:text-5xl font-light text-white tracking-tight">
            The Scale of{' '}
            <em className="font-serif not-italic text-[#E8702A]">LITHOS</em>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {STATISTICS.map((stat, i) => (
            <StatCard key={stat.id} stat={stat} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
