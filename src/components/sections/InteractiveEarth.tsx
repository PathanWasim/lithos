import { lazy, Suspense } from 'react'
import { motion } from 'framer-motion'
import { Globe } from 'lucide-react'
import { useInView } from '@/hooks/useInView'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { ThreeErrorBoundary } from '@/components/three/ErrorBoundary'

// Lazy load the heavy R3F scene
const EarthScene = lazy(() =>
  import('@/components/three/EarthScene').then((m) => ({ default: m.EarthScene })),
)

function EarthLoader() {
  return (
    <div className="flex flex-col items-center justify-center h-full gap-4">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
      >
        <Globe className="w-10 h-10 text-[#E8702A]/60" />
      </motion.div>
      <p className="text-white/30 text-sm">Loading Earth...</p>
    </div>
  )
}

const EASE = [0.25, 0.4, 0.25, 1] as [number, number, number, number]

export function InteractiveEarth() {
  const { ref, inView } = useInView({ threshold: 0.1, once: true })

  return (
    <section
      id="earth"
      className="py-32 bg-[#050505] overflow-hidden"
      aria-labelledby="earth-heading"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionHeader
          eyebrow="Interactive Earth"
          title="Explore Our"
          titleItalic="Planet"
          description="Rotate, zoom, and click geological hotspots to discover rock formations, minerals, and tectonic history across the globe."
          className="mb-16"
        />

        <motion.div
          ref={ref as React.RefObject<HTMLDivElement>}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, ease: EASE }}
          className="relative w-full h-[600px] md:h-[700px] rounded-3xl overflow-hidden border border-white/8 bg-[#050a15]"
        >
          {inView && (
            <ThreeErrorBoundary>
              <Suspense fallback={<EarthLoader />}>
                <EarthScene className="w-full h-full" />
              </Suspense>
            </ThreeErrorBoundary>
          )}
        </motion.div>

        {/* Interaction hints */}
        <div className="flex flex-wrap items-center justify-center gap-6 mt-8">
          {[
            { icon: '🖱️', label: 'Drag to rotate' },
            { icon: '🔍', label: 'Scroll to zoom' },
            { icon: '📍', label: 'Click markers to explore' },
          ].map(({ icon, label }) => (
            <div key={label} className="flex items-center gap-2 text-white/30 text-sm">
              <span>{icon}</span>
              <span>{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
