import { Suspense, useState, useCallback, memo } from 'react'
import { Canvas } from '@react-three/fiber'
import { Stars } from '@react-three/drei'
import { motion, AnimatePresence } from 'framer-motion'
import {
  X,
  MapPin,
  Mountain,
  Gem,
  Flame,
  Clock,
  ChevronRight,
  Layers,
} from 'lucide-react'
import { Earth } from './Earth'
import { GEO_HOTSPOTS } from '@/data/hotspots'
import type { GeoHotspot } from '@/types'
import { GlassPanel } from '@/components/ui/GlassPanel'
import { Badge } from '@/components/ui/Badge'
import { cn } from '@/lib/utils'

const typeConfig = {
  volcano: { icon: Flame, color: '#ff4422', label: 'Volcano' },
  formation: { icon: Mountain, color: '#E8702A', label: 'Formation' },
  minerals: { icon: Gem, color: '#44aaff', label: 'Minerals' },
  fossil: { icon: Layers, color: '#aa66ff', label: 'Fossil Site' },
  mountain: { icon: Mountain, color: '#66cc88', label: 'Mountain' },
} as const

interface HotspotInfoPanelProps {
  hotspot: GeoHotspot
  onClose: () => void
}

function HotspotInfoPanel({ hotspot, onClose }: HotspotInfoPanelProps) {
  const config = typeConfig[hotspot.type]
  const Icon = config.icon

  return (
    <motion.div
      initial={{ opacity: 0, x: 20, filter: 'blur(8px)' }}
      animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
      exit={{ opacity: 0, x: 20, filter: 'blur(8px)' }}
      transition={{ duration: 0.35, ease: [0.25, 0.4, 0.25, 1] }}
      className="absolute right-4 top-4 bottom-4 w-[340px] flex flex-col"
    >
      <GlassPanel className="flex flex-col h-full overflow-hidden" rounded="2xl">
        {/* Header image */}
        <div className="relative h-40 shrink-0 overflow-hidden rounded-t-2xl">
          <img
            src={hotspot.image}
            alt={hotspot.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#111]/80 to-transparent" />
          <button
            onClick={onClose}
            aria-label="Close panel"
            className="absolute top-3 right-3 w-7 h-7 rounded-lg bg-black/40 backdrop-blur-md flex items-center justify-center text-white/70 hover:text-white transition-colors"
          >
            <X className="w-3.5 h-3.5" />
          </button>
          <div className="absolute bottom-3 left-3">
            <Badge variant="glass">
              <Icon className="w-3 h-3 mr-1" style={{ color: config.color }} />
              {config.label}
            </Badge>
          </div>
        </div>

        {/* Content */}
        <div className="flex flex-col gap-4 p-4 overflow-y-auto no-scrollbar flex-1">
          <div>
            <h3 className="text-white font-semibold text-lg leading-tight">
              {hotspot.name}
            </h3>
            <p className="text-white/55 text-sm mt-1 leading-relaxed">
              {hotspot.description}
            </p>
          </div>

          {/* Stats grid */}
          <div className="grid grid-cols-2 gap-2">
            <div className="bg-white/4 rounded-xl p-3">
              <div className="flex items-center gap-1.5 text-white/40 text-xs mb-1">
                <Mountain className="w-3 h-3" />
                Elevation
              </div>
              <p className="text-white text-sm font-medium">{hotspot.elevation}</p>
            </div>
            <div className="bg-white/4 rounded-xl p-3">
              <div className="flex items-center gap-1.5 text-white/40 text-xs mb-1">
                <Clock className="w-3 h-3" />
                Age
              </div>
              <p className="text-white text-sm font-medium">{hotspot.age}</p>
            </div>
          </div>

          {/* Minerals */}
          <div>
            <h4 className="text-white/40 text-xs uppercase tracking-widest mb-2 flex items-center gap-2">
              <Gem className="w-3 h-3" />
              Minerals
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {hotspot.minerals.map((m) => (
                <Badge key={m} variant="outline" className="text-xs">
                  {m}
                </Badge>
              ))}
            </div>
          </div>

          {/* Facts */}
          <div>
            <h4 className="text-white/40 text-xs uppercase tracking-widest mb-2 flex items-center gap-2">
              <ChevronRight className="w-3 h-3" />
              Key Facts
            </h4>
            <ul className="space-y-2">
              {hotspot.facts.map((fact, i) => (
                <li key={i} className="flex gap-2 text-sm text-white/60">
                  <span
                    className="w-1 h-1 rounded-full bg-[#E8702A] mt-2 shrink-0"
                    aria-hidden="true"
                  />
                  {fact}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </GlassPanel>
    </motion.div>
  )
}

interface EarthSceneProps {
  className?: string
}

function EarthSceneInner({ className }: EarthSceneProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null)

  const selectedHotspot = GEO_HOTSPOTS.find((h) => h.id === selectedId) ?? null

  const handleSelect = useCallback((id: string | null) => {
    setSelectedId(id)
  }, [])

  return (
    <div className={cn('relative', className)}>
      {/* Hint text */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.6 }}
        className="absolute top-4 left-4 z-10 pointer-events-none"
      >
        <div className="flex items-center gap-2 text-white/30 text-xs">
          <MapPin className="w-3 h-3" />
          <span>Click markers to explore geological sites</span>
        </div>
      </motion.div>

      {/* Legend */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 0.6 }}
        className="absolute bottom-4 left-4 z-10"
      >
        <GlassPanel className="p-3" rounded="xl">
          <div className="flex flex-col gap-2">
            {Object.entries(typeConfig).map(([type, { color, label }]) => (
              <div key={type} className="flex items-center gap-2">
                <span
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: color }}
                />
                <span className="text-white/45 text-xs">{label}</span>
              </div>
            ))}
          </div>
        </GlassPanel>
      </motion.div>

      {/* R3F Canvas */}
      <Canvas
        camera={{ position: [0, 0, 2.8], fov: 45, near: 0.1, far: 100 }}
        gl={{
          antialias: true,
          powerPreference: 'high-performance',
          toneMapping: 3, // ACESFilmicToneMapping
          toneMappingExposure: 0.9,
        }}
        dpr={[1, 2]}
        style={{ width: '100%', height: '100%' }}
      >
        <Stars
          radius={100}
          depth={60}
          count={3000}
          factor={4}
          saturation={0}
          fade={true}
          speed={0.5}
        />

        <Suspense fallback={null}>
          <Earth
            hotspots={GEO_HOTSPOTS}
            selectedHotspotId={selectedId}
            onSelectHotspot={handleSelect}
            autoRotate={!selectedId}
          />
        </Suspense>
      </Canvas>

      {/* Info panel */}
      <AnimatePresence>
        {selectedHotspot && (
          <HotspotInfoPanel
            hotspot={selectedHotspot}
            onClose={() => setSelectedId(null)}
          />
        )}
      </AnimatePresence>
    </div>
  )
}

export const EarthScene = memo(EarthSceneInner)
