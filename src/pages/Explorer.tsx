import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Flame,
  Layers,
  Gem,
  ChevronDown,
  ChevronUp,
  Scale,
  ArrowLeftRight,
  Info,
} from 'lucide-react'
import { ROCK_TYPES } from '@/data/rocks'
import { PageTransition } from '@/components/layout/PageTransition'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { Badge } from '@/components/ui/Badge'
import { GlassPanel } from '@/components/ui/GlassPanel'
import type { RockType } from '@/types'
import { useInView } from '@/hooks/useInView'

const CATEGORIES = [
  { id: 'all', label: 'All Rocks', icon: Layers },
  { id: 'igneous', label: 'Igneous', icon: Flame },
  { id: 'sedimentary', label: 'Sedimentary', icon: Layers },
  { id: 'metamorphic', label: 'Metamorphic', icon: Gem },
] as const

const categoryColors = {
  igneous: '#ff5533',
  sedimentary: '#ddaa44',
  metamorphic: '#6677ff',
} as const

// Hardness scale visual
function HardnessBar({ value }: { value: number }) {
  const percentage = (value / 10) * 100
  return (
    <div className="flex items-center gap-2">
      <div className="flex-1 h-1.5 bg-white/8 rounded-full overflow-hidden">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-[#E8702A] to-[#f0a060]"
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.8, ease: [0.25, 0.4, 0.25, 1] }}
        />
      </div>
      <span className="text-white/50 text-xs w-8">{value}/10</span>
    </div>
  )
}

function RockDetailCard({ rock }: { rock: RockType }) {
  const [expanded, setExpanded] = useState(false)
  const { ref, inView } = useInView({ threshold: 0.05 })
  const color = categoryColors[rock.category]

  return (
    <motion.article
      ref={ref as React.RefObject<HTMLElement>}
      initial={{ opacity: 0, y: 32 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, ease: [0.25, 0.4, 0.25, 1] }}
      className="bg-[#111] border border-white/6 rounded-3xl overflow-hidden group hover:border-white/12 transition-colors"
      id={rock.id}
    >
      {/* Image */}
      <div className="relative h-56 overflow-hidden">
        <motion.img
          src={rock.image}
          alt={rock.name}
          className="w-full h-full object-cover"
          whileHover={{ scale: 1.06 }}
          transition={{ duration: 0.6 }}
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#111] via-transparent to-transparent" />

        {/* Category chip */}
        <div className="absolute top-4 left-4">
          <span
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium border"
            style={{
              backgroundColor: `${color}20`,
              borderColor: `${color}40`,
              color,
            }}
          >
            {rock.category.charAt(0).toUpperCase() + rock.category.slice(1)}
          </span>
        </div>

        {/* Hardness */}
        <div className="absolute top-4 right-4 px-2.5 py-1 rounded-lg bg-black/50 backdrop-blur-md text-xs text-white/70 font-medium">
          {rock.hardness} Mohs
        </div>

        {/* Color swatch */}
        <div
          className="absolute bottom-4 right-4 w-5 h-5 rounded-full border-2 border-white/20"
          style={{ backgroundColor: rock.color }}
          title={`Typical color: ${rock.color}`}
        />
      </div>

      {/* Content */}
      <div className="p-6">
        <h2 className="text-white text-xl font-medium mb-1 group-hover:text-[#E8702A] transition-colors">
          {rock.name}
        </h2>
        <p className="text-white/50 text-sm leading-relaxed mb-4">
          {rock.description}
        </p>

        {/* Hardness bar */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-white/30 text-xs uppercase tracking-wider">
              Hardness
            </span>
          </div>
          <HardnessBar value={rock.hardness} />
        </div>

        {/* Texture */}
        <div className="flex items-start gap-2 mb-4">
          <span className="text-white/30 text-xs uppercase tracking-wider shrink-0 mt-0.5">
            Texture
          </span>
          <span className="text-white/65 text-xs">{rock.texture}</span>
        </div>

        {/* Composition tags */}
        <div className="mb-4">
          <p className="text-white/30 text-xs uppercase tracking-wider mb-2">
            Composition
          </p>
          <div className="flex flex-wrap gap-1.5">
            {rock.composition.map((comp) => (
              <Badge key={comp} variant="default" className="text-[10px]">
                {comp}
              </Badge>
            ))}
          </div>
        </div>

        {/* Expandable: Formation + Examples */}
        <button
          onClick={() => setExpanded((e) => !e)}
          className="flex items-center gap-2 text-[#E8702A] text-sm mt-2 hover:text-[#f07d35] transition-colors"
          aria-expanded={expanded}
        >
          <Info className="w-3.5 h-3.5" />
          {expanded ? 'Less detail' : 'More detail'}
          {expanded ? (
            <ChevronUp className="w-3.5 h-3.5" />
          ) : (
            <ChevronDown className="w-3.5 h-3.5" />
          )}
        </button>

        <AnimatePresence>
          {expanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <div className="pt-4 space-y-4 border-t border-white/6 mt-4">
                <div>
                  <p className="text-white/30 text-xs uppercase tracking-wider mb-1.5">
                    Formation Process
                  </p>
                  <p className="text-white/60 text-sm leading-relaxed">
                    {rock.formation}
                  </p>
                </div>
                <div>
                  <p className="text-white/30 text-xs uppercase tracking-wider mb-1.5">
                    Notable Examples
                  </p>
                  <ul className="space-y-1">
                    {rock.examples.map((ex) => (
                      <li
                        key={ex}
                        className="flex items-start gap-2 text-sm text-white/60"
                      >
                        <span className="w-1 h-1 rounded-full bg-[#E8702A] mt-2 shrink-0" />
                        {ex}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.article>
  )
}

// Comparison tool
function ComparisonTool({
  rocks,
  selectedIds,
}: {
  rocks: RockType[]
  selectedIds: string[]
  onToggle?: (id: string) => void
}) {
  if (selectedIds.length < 2) return null

  const compareRocks = selectedIds
    .slice(0, 2)
    .map((id) => rocks.find((r) => r.id === id))
    .filter(Boolean) as RockType[]

  if (compareRocks.length < 2) return null

  const [a, b] = compareRocks

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 24 }}
        className="mb-12"
      >
        <GlassPanel className="p-6" rounded="3xl">
          <div className="flex items-center gap-2 mb-6">
            <Scale className="w-4 h-4 text-[#E8702A]" />
            <h3 className="text-white font-medium">Comparison</h3>
            <span className="text-white/30 text-sm">— {a.name} vs {b.name}</span>
          </div>

          <div className="grid grid-cols-3 gap-4">
            {/* Labels */}
            <div className="space-y-4 pt-8">
              {['Category', 'Hardness', 'Texture', 'Formation'].map((label) => (
                <div
                  key={label}
                  className="h-10 flex items-center text-white/40 text-xs uppercase tracking-wider"
                >
                  {label}
                </div>
              ))}
            </div>

            {/* Rock A */}
            <div className="space-y-4">
              <div className="text-center font-medium text-white">{a.name}</div>
              {[
                a.category,
                `${a.hardness} Mohs`,
                a.texture,
                a.formation.slice(0, 60) + '…',
              ].map((val, i) => (
                <div
                  key={i}
                  className="h-10 flex items-center text-white/65 text-sm bg-white/3 rounded-xl px-3"
                >
                  {val}
                </div>
              ))}
            </div>

            {/* Rock B */}
            <div className="space-y-4">
              <div className="text-center font-medium text-white">{b.name}</div>
              {[
                b.category,
                `${b.hardness} Mohs`,
                b.texture,
                b.formation.slice(0, 60) + '…',
              ].map((val, i) => (
                <div
                  key={i}
                  className="h-10 flex items-center text-white/65 text-sm bg-white/3 rounded-xl px-3"
                >
                  {val}
                </div>
              ))}
            </div>
          </div>
        </GlassPanel>
      </motion.div>
    </AnimatePresence>
  )
}

export default function Explorer() {
  const [activeCategory, setActiveCategory] = useState<string>('all')
  const [compareIds, setCompareIds] = useState<string[]>([])
  const [compareMode, setCompareMode] = useState(false)

  const filteredRocks = useMemo(
    () =>
      activeCategory === 'all'
        ? ROCK_TYPES
        : ROCK_TYPES.filter((r) => r.category === activeCategory),
    [activeCategory],
  )

  const toggleCompare = (id: string) => {
    setCompareIds((prev) =>
      prev.includes(id)
        ? prev.filter((i) => i !== id)
        : prev.length < 2
        ? [...prev, id]
        : [prev[1], id],
    )
  }

  return (
    <PageTransition>
      <main className="min-h-screen bg-[#050505]">
        {/* Hero */}
        <div className="relative pt-32 pb-16 overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(232,112,42,0.08),transparent_60%)]" />
          <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
            <SectionHeader
              eyebrow="Rock Explorer"
              title="The Three"
              titleItalic="Families"
              description="Explore igneous, sedimentary, and metamorphic rocks in depth — compare formation processes, hardness, composition, and real-world examples."
            />
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 lg:px-8 pb-32">
          {/* Controls */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-10">
            {/* Category filter */}
            <div className="flex flex-wrap items-center gap-2">
              {CATEGORIES.map(({ id, label, icon: Icon }) => {
                const isActive = activeCategory === id
                return (
                  <button
                    key={id}
                    onClick={() => setActiveCategory(id)}
                    className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm transition-all ${
                      isActive
                        ? 'bg-[#E8702A]/15 text-white border border-[#E8702A]/30'
                        : 'text-white/50 border border-white/8 hover:text-white hover:border-white/16'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    {label}
                  </button>
                )
              })}
            </div>

            {/* Compare toggle */}
            <button
              onClick={() => {
                setCompareMode((m) => !m)
                if (compareMode) setCompareIds([])
              }}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm border transition-all ${
                compareMode
                  ? 'bg-[#E8702A]/15 border-[#E8702A]/30 text-white'
                  : 'border-white/8 text-white/50 hover:text-white hover:border-white/16'
              }`}
            >
              <ArrowLeftRight className="w-4 h-4" />
              {compareMode ? 'Exit Compare' : 'Compare Rocks'}
            </button>
          </div>

          {/* Compare mode hint */}
          {compareMode && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6 px-4 py-3 rounded-xl bg-[#E8702A]/8 border border-[#E8702A]/20 text-white/70 text-sm flex items-center gap-2"
            >
              <ArrowLeftRight className="w-4 h-4 text-[#E8702A]" />
              Select 2 rocks to compare them side-by-side.{' '}
              {compareIds.length > 0 && (
                <span className="text-white">
                  {compareIds.length}/2 selected
                </span>
              )}
            </motion.div>
          )}

          {/* Comparison panel */}
          {compareMode && compareIds.length === 2 && (
            <ComparisonTool
              rocks={ROCK_TYPES}
              selectedIds={compareIds}
              onToggle={toggleCompare}
            />
          )}

          {/* Rock grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="sync">
              {filteredRocks.map((rock) => (
                <div
                  key={rock.id}
                  className={`relative ${
                    compareMode ? 'cursor-pointer' : ''
                  }`}
                  onClick={compareMode ? () => toggleCompare(rock.id) : undefined}
                >
                  {/* Compare selection overlay */}
                  {compareMode && (
                    <div
                      className={`absolute inset-0 z-10 rounded-3xl border-2 transition-all pointer-events-none ${
                        compareIds.includes(rock.id)
                          ? 'border-[#E8702A] bg-[#E8702A]/6'
                          : 'border-transparent hover:border-white/20'
                      }`}
                    />
                  )}
                  {compareMode && compareIds.includes(rock.id) && (
                    <div className="absolute top-4 left-4 z-20 w-6 h-6 rounded-full bg-[#E8702A] flex items-center justify-center">
                      <span className="text-white text-xs font-bold">
                        {compareIds.indexOf(rock.id) + 1}
                      </span>
                    </div>
                  )}
                  <RockDetailCard rock={rock} />
                </div>
              ))}
            </AnimatePresence>
          </div>

          {filteredRocks.length === 0 && (
            <div className="text-center py-20 text-white/30">
              No rocks found for this filter.
            </div>
          )}
        </div>
      </main>
    </PageTransition>
  )
}
