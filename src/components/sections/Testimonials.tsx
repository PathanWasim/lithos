import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react'
import { useInView } from '@/hooks/useInView'
import { TESTIMONIALS } from '@/data/stats'
import { SectionHeader } from '@/components/ui/SectionHeader'

export function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0)
  const { ref, inView } = useInView({ threshold: 0.2 })

  const next = () => setActiveIndex((i) => (i + 1) % TESTIMONIALS.length)
  const prev = () => setActiveIndex((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)

  const current = TESTIMONIALS[activeIndex]

  return (
    <section
      className="py-32 bg-[#0a0a0a] overflow-hidden"
      aria-labelledby="testimonials-heading"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionHeader
          eyebrow="Testimonials"
          title="Trusted by"
          titleItalic="Scientists"
          className="mb-16"
        />

        <div
          ref={ref as React.RefObject<HTMLDivElement>}
          className="relative max-w-3xl mx-auto"
        >
          {/* Large quote icon */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5 }}
            className="flex justify-center mb-10"
          >
            <div className="w-16 h-16 rounded-2xl bg-[#E8702A]/10 border border-[#E8702A]/20 flex items-center justify-center">
              <Quote className="w-7 h-7 text-[#E8702A]" />
            </div>
          </motion.div>

          {/* Testimonial content */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, x: 40, filter: 'blur(8px)' }}
              animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, x: -40, filter: 'blur(8px)' }}
              transition={{ duration: 0.5, ease: [0.25, 0.4, 0.25, 1] }}
              className="text-center"
            >
              <blockquote className="text-white/80 text-xl md:text-2xl font-light leading-relaxed mb-10 italic">
                "{current.quote}"
              </blockquote>

              <div className="flex flex-col items-center gap-3">
                <img
                  src={current.avatar}
                  alt={current.author}
                  className="w-14 h-14 rounded-full object-cover border-2 border-white/10"
                />
                <div>
                  <p className="text-white font-medium">{current.author}</p>
                  <p className="text-white/40 text-sm">
                    {current.role} · {current.institution}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-10">
            <button
              onClick={prev}
              aria-label="Previous testimonial"
              className="w-10 h-10 rounded-full border border-white/12 flex items-center justify-center text-white/40 hover:text-white hover:border-white/30 transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            {/* Dots */}
            <div className="flex items-center gap-2">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveIndex(i)}
                  aria-label={`Go to testimonial ${i + 1}`}
                  className={`transition-all duration-300 rounded-full ${
                    i === activeIndex
                      ? 'w-6 h-1.5 bg-[#E8702A]'
                      : 'w-1.5 h-1.5 bg-white/20 hover:bg-white/40'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={next}
              aria-label="Next testimonial"
              className="w-10 h-10 rounded-full border border-white/12 flex items-center justify-center text-white/40 hover:text-white hover:border-white/30 transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
