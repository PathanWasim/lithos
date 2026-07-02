import { useRef, useEffect, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Clock, ArrowDown, Info } from 'lucide-react'
import { GEOLOGIC_TIMELINE } from '@/data/timeline'
import { PageTransition } from '@/components/layout/PageTransition'
import { Badge } from '@/components/ui/Badge'
import { GlassPanel } from '@/components/ui/GlassPanel'
import { useReducedMotion } from '@/hooks/useMediaQuery'
import type { GeologicPeriod } from '@/types'

gsap.registerPlugin(ScrollTrigger)

function formatMya(mya: number): string {
  if (mya >= 1000) return `${(mya / 1000).toFixed(1)} Ga`
  if (mya >= 1) return `${mya} Ma`
  return `${(mya * 1000).toFixed(0)} Ka`
}

function TimelinePeriodSection({
  period,
  index,
  total,
}: {
  period: GeologicPeriod
  index: number
  total: number
}) {
  const sectionRef = useRef<HTMLDivElement>(null)
  const imageRef = useRef<HTMLDivElement>(null)
  const prefersReduced = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  const imageY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReduced ? ['0%', '0%'] : ['-8%', '8%'],
  )

  const contentOpacity = useTransform(scrollYProgress, [0.2, 0.4, 0.7, 0.9], [0, 1, 1, 0])
  const contentY = useTransform(scrollYProgress, [0.2, 0.5], ['30px', '0px'])

  const isEven = index % 2 === 0

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-center overflow-hidden"
      id={period.id}
      aria-label={`${period.name} — ${period.era}`}
    >
      {/* Parallax background image */}
      <motion.div
        ref={imageRef}
        className="absolute inset-0"
        style={{ y: imageY }}
      >
        <img
          src={period.image}
          alt={period.name}
          className="w-full h-full object-cover scale-110"
          loading="lazy"
        />
        {/* Dark overlay */}
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(${
              isEven ? '90deg' : '270deg'
            }, rgba(5,5,5,0.92) 0%, rgba(5,5,5,0.70) 50%, rgba(5,5,5,0.30) 100%)`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/60 via-transparent to-transparent" />
      </motion.div>

      {/* Colored top strip */}
      <div
        className="absolute top-0 left-0 right-0 h-1"
        style={{
          background: `linear-gradient(90deg, ${period.color}, transparent)`,
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-24 w-full">
        <motion.div
          style={prefersReduced ? {} : { opacity: contentOpacity, y: contentY }}
          className={`max-w-xl ${isEven ? '' : 'ml-auto'}`}
        >
          {/* Era chip */}
          <div className="flex items-center gap-3 mb-6">
            <span
              className="w-10 h-10 flex items-center justify-center text-xl rounded-xl"
              style={{ backgroundColor: `${period.color}20` }}
              aria-hidden="true"
            >
              {period.icon}
            </span>
            <div>
              <span className="text-white/30 text-xs uppercase tracking-widest block">
                {period.era}
              </span>
              <span
                className="text-sm font-medium"
                style={{ color: period.color }}
              >
                {formatMya(period.startMya)} – {formatMya(period.endMya)} ago
              </span>
            </div>
          </div>

          {/* Title */}
          <h2 className="text-4xl md:text-5xl font-light text-white leading-tight mb-4">
            {period.name}
          </h2>

          {/* Index / total */}
          <div className="flex items-center gap-2 mb-6">
            <div
              className="h-px flex-1 max-w-24"
              style={{ backgroundColor: period.color }}
            />
            <span className="text-white/25 text-xs">
              {index + 1} / {total}
            </span>
          </div>

          {/* Description */}
          <p className="text-white/65 text-base leading-relaxed mb-8">
            {period.description}
          </p>

          {/* Events */}
          <GlassPanel className="p-5 mb-6" rounded="2xl">
            <h3 className="text-white/40 text-xs uppercase tracking-widest mb-3 flex items-center gap-2">
              <Info className="w-3 h-3" />
              Key Events
            </h3>
            <ul className="space-y-2.5">
              {period.events.map((event, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08, duration: 0.4 }}
                  viewport={{ once: true }}
                  className="flex items-start gap-2.5 text-sm text-white/60"
                >
                  <span
                    className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0"
                    style={{ backgroundColor: period.color }}
                    aria-hidden="true"
                  />
                  {event}
                </motion.li>
              ))}
            </ul>
          </GlassPanel>

          {/* Lifeforms */}
          <div className="flex flex-wrap gap-1.5">
            {period.lifeforms.map((lf) => (
              <Badge key={lf} variant="glass" className="text-xs">
                {lf}
              </Badge>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Index dot on the right edge */}
      <div className="absolute right-8 top-1/2 -translate-y-1/2 hidden lg:flex flex-col items-center gap-2">
        {GEOLOGIC_TIMELINE.map((_, i) => (
          <div
            key={i}
            className="w-1.5 rounded-full transition-all duration-300"
            style={{
              height: i === index ? 24 : 6,
              backgroundColor:
                i === index ? period.color : 'rgba(255,255,255,0.15)',
            }}
          />
        ))}
      </div>
    </section>
  )
}

function TimelineNav({
  periods,
  activeIndex,
}: {
  periods: GeologicPeriod[]
  activeIndex: number
}) {
  return (
    <div className="fixed left-6 top-1/2 -translate-y-1/2 z-30 hidden xl:flex flex-col gap-3">
      {periods.map((period, i) => (
        <a
          key={period.id}
          href={`#${period.id}`}
          title={period.name}
          className={`flex items-center gap-2 group transition-all duration-300 ${
            i === activeIndex ? 'opacity-100' : 'opacity-30 hover:opacity-70'
          }`}
        >
          <div
            className="w-2 h-2 rounded-full transition-all duration-300"
            style={{
              backgroundColor: period.color,
              transform: i === activeIndex ? 'scale(1.5)' : 'scale(1)',
            }}
          />
          <span
            className={`text-xs text-white/50 transition-all duration-300 ${
              i === activeIndex ? 'opacity-100' : 'opacity-0 group-hover:opacity-70'
            }`}
          >
            {period.name}
          </span>
        </a>
      ))}
    </div>
  )
}

export default function Timeline() {
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    const sections = GEOLOGIC_TIMELINE.map((p) =>
      document.getElementById(p.id),
    ).filter(Boolean) as HTMLElement[]

    const observers = sections.map((section, i) => {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveIndex(i)
          }
        },
        { threshold: 0.5 },
      )
      observer.observe(section)
      return observer
    })

    return () => {
      observers.forEach((o) => o.disconnect())
      // Kill any ScrollTrigger instances created in this page
      ScrollTrigger.getAll().forEach((t) => t.kill())
    }
  }, [])

  return (
    <PageTransition>
      <main className="bg-[#050505]">
        {/* Header */}
        <div className="relative h-screen flex flex-col items-center justify-center overflow-hidden">
          <div className="absolute inset-0">
            <img
              src="https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=2000&q=85"
              alt="Earth from space"
              className="w-full h-full object-cover opacity-30"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#050505]/40 via-transparent to-[#050505]" />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.25, 0.4, 0.25, 1] }}
            className="relative z-10 text-center px-6 max-w-3xl"
          >
            <div className="flex items-center justify-center gap-3 mb-6">
              <span className="h-px w-12 bg-[#E8702A]" />
              <Clock className="w-4 h-4 text-[#E8702A]" />
              <span className="text-[#E8702A] text-xs font-semibold uppercase tracking-[0.2em]">
                Deep Time
              </span>
              <span className="h-px w-12 bg-[#E8702A]" />
            </div>

            <h1 className="text-6xl md:text-7xl font-light text-white tracking-tight mb-6">
              4.6 Billion{' '}
              <em className="font-serif not-italic text-[#E8702A]">Years</em>
            </h1>

            <p className="text-white/55 text-lg leading-relaxed mb-12">
              From the Hadean inferno to the Holocene — scroll through Earth's
              complete geological biography.
            </p>

            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="flex flex-col items-center gap-2 text-white/25"
            >
              <span className="text-xs uppercase tracking-widest">Scroll to explore</span>
              <ArrowDown className="w-4 h-4" />
            </motion.div>
          </motion.div>

          {/* Time scale bar */}
          <div className="absolute bottom-8 left-0 right-0 px-8 lg:px-16">
            <div className="flex items-center gap-0 max-w-4xl mx-auto">
              {GEOLOGIC_TIMELINE.map((period) => (
                <a
                  key={period.id}
                  href={`#${period.id}`}
                  className="group relative flex-1 h-1.5 first:rounded-l-full last:rounded-r-full overflow-hidden"
                  style={{ backgroundColor: `${period.color}40` }}
                  title={period.name}
                >
                  <div
                    className="absolute inset-0 origin-left group-hover:scale-x-100 transition-transform duration-300"
                    style={{ backgroundColor: period.color }}
                  />
                </a>
              ))}
            </div>
            <div className="flex items-center justify-between mt-2 text-white/20 text-xs max-w-4xl mx-auto">
              <span>4.6 Ga</span>
              <span>Today</span>
            </div>
          </div>
        </div>

        {/* Side navigation */}
        <TimelineNav periods={GEOLOGIC_TIMELINE} activeIndex={activeIndex} />

        {/* Period sections */}
        {GEOLOGIC_TIMELINE.map((period, i) => (
          <TimelinePeriodSection
            key={period.id}
            period={period}
            index={i}
            total={GEOLOGIC_TIMELINE.length}
          />
        ))}

        {/* Closing section */}
        <div className="py-32 text-center bg-[#050505]">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <p className="text-white/20 text-sm uppercase tracking-widest mb-4">
              You've reached the present
            </p>
            <h2 className="text-4xl font-light text-white mb-4">
              The story{' '}
              <em className="font-serif not-italic text-[#E8702A]">continues</em>
            </h2>
            <p className="text-white/40 max-w-md mx-auto text-sm leading-relaxed px-6">
              We are living in the sixth chapter of Earth's mass extinction events.
              The geological record we leave behind will be studied for millions of years.
            </p>
          </motion.div>
        </div>
      </main>
    </PageTransition>
  )
}
