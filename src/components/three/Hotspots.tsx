import { memo } from 'react'
import { Html } from '@react-three/drei'
import { motion } from 'framer-motion'
import { Flame, Mountain, Gem, Search } from 'lucide-react'
import type { GeoHotspot } from '@/types'
import { latLonToCartesian } from '@/lib/utils'

interface HotspotMarkerProps {
  hotspot: GeoHotspot
  isSelected: boolean
  onClick: (id: string) => void
}

const typeIcons = {
  volcano: Flame,
  formation: Mountain,
  minerals: Gem,
  fossil: Search,
  mountain: Mountain,
} as const

const typeColors = {
  volcano: '#ff4422',
  formation: '#E8702A',
  minerals: '#44aaff',
  fossil: '#aa66ff',
  mountain: '#66cc88',
} as const

function HotspotMarkerInner({ hotspot, isSelected, onClick }: HotspotMarkerProps) {
  const position = latLonToCartesian(hotspot.lat, hotspot.lon, 1.01)
  const Icon = typeIcons[hotspot.type]
  const color = typeColors[hotspot.type]

  return (
    <mesh position={position}>
      <Html
        center
        style={{ pointerEvents: 'auto' }}
        distanceFactor={3}
        zIndexRange={[10, 20]}
        occlude={false}
      >
        <button
          onClick={(e) => {
            e.stopPropagation()
            onClick(hotspot.id)
          }}
          aria-label={`View ${hotspot.name}`}
          className="group relative flex items-center justify-center"
          style={{ width: 32, height: 32 }}
        >
          {/* Pulse ring */}
          <motion.div
            className="absolute inset-0 rounded-full border-2"
            style={{ borderColor: color }}
            animate={
              isSelected
                ? { scale: [1, 1.5, 1], opacity: [0.6, 0, 0.6] }
                : { scale: [1, 1.8, 1], opacity: [0.4, 0, 0.4] }
            }
            transition={{ duration: 2, repeat: Infinity, ease: 'easeOut' }}
          />

          {/* Dot */}
          <motion.div
            className="relative w-6 h-6 rounded-full border-2 flex items-center justify-center cursor-pointer"
            style={{
              backgroundColor: isSelected ? color : `${color}33`,
              borderColor: color,
              backdropFilter: 'blur(4px)',
            }}
            whileHover={{ scale: 1.2 }}
            animate={isSelected ? { scale: 1.1 } : { scale: 1 }}
          >
            <Icon
              style={{ width: 10, height: 10, color: isSelected ? '#fff' : color }}
            />
          </motion.div>
        </button>
      </Html>
    </mesh>
  )
}

const HotspotMarker = memo(HotspotMarkerInner)

interface HotspotsProps {
  hotspots: GeoHotspot[]
  selectedId: string | null
  onSelect: (id: string | null) => void
}

export function Hotspots({ hotspots, selectedId, onSelect }: HotspotsProps) {
  return (
    <group>
      {hotspots.map((hotspot) => (
        <HotspotMarker
          key={hotspot.id}
          hotspot={hotspot}
          isSelected={selectedId === hotspot.id}
          onClick={(id) => onSelect(selectedId === id ? null : id)}
        />
      ))}
    </group>
  )
}
