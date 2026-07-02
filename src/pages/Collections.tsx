import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Filter, ArrowRight, Layers } from 'lucide-react'
import { COLLECTIONS } from '@/data/collections'
import { PageTransition } from '@/components/layout/PageTransition'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { Badge } from '@/components/ui/Badge'
import { useInView } from '@/hooks/useInView'
import type { Collection, CollectionCategory } from '@/types'
import { cn } from '@/lib/utils'

const ALL_CATEGORIES: Array<{ id: 'all' | CollectionCategory; label: string }> = [
  { id: 'all', label: 'All' },
  { id: 'minerals', label: 'Minerals' },
  { id: 'fossils', label: 'Fossils' },
  { id: 'meteorites', label: 'Meteorites' },
  { id: 'volcanoes', label: 'Volcanoes' },
  { id: 'mountains', label: 'Mountains' },
  { id: 'crystals', label: 'Crystals' },
]

function CollectionHeroCard({ collection }: { collection: Collection }) {
  const [hovered, setHovered] = useState(false)
  const { ref, inView } = useInView({ threshold: 0.05 })

  return (
    <motion.article
      ref={ref as React.RefObject<HTMLElement>}
      initial={{ opacity: 0, y: 32 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, ease: [0.25, 0.4, 0.25, 1] }}
      className="masonry-item group"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div
        className="relative overflow-hidden rounded-3xl bg-[#111] border border-white/6 cursor-pointer"
        id={collection.id}
      >
        {/* Image */}
        <div className={collection.featured ? 'h-80' : 'h-56'}>
          <motion.img
            src={collection.image}
            alt={collection.name}
            className="w-full h-full object-cover"
            animate={hovered ? { scale: 1.07 } : { scale: 1 }}
            transition={{ duration: 0.7, ease: [0.25, 0.4, 0.25, 1] }}
            loading="lazy"
          />
        </div>

        {/* Persistent gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#111]/95 via-[#111]/30 to-transparent" />

        {/* Hover tint */}
        <motion.div
          className="absolute inset-0 bg-[#E8702A]/8"
          animate={{ opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.35 }}
        />

        {/* Content overlay at bottom */}
        <div className="absolute bottom-0 left-0 right-0 p-6">
          <div className="flex items-center gap-2 mb-2">
            <Badge variant="accent">{collection.category}</Badge>
            <span className="text-white/30 text-xs">
              {collection.count.toLocaleString()} specimens
            </span>
          </div>

          <h2 className="text-white text-2xl font-light mb-1 group-hover:text-[#E8702A] transition-colors">
            {collection.name}
          </h2>

          <motion.p
            animate={hovered ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
            transition={{ duration: 0.3 }}
            className="text-white/55 text-sm leading-relaxed mb-4"
          >
            {collection.description}
          </motion.p>

          <motion.div
            animate={hovered ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="flex items-center gap-2 text-[#E8702A] text-sm font-medium"
          >
            Browse Collection
            <ArrowRight className="w-4 h-4" />
          </motion.div>
        </div>

        {/* Count badge top right */}
        <div className="absolute top-4 right-4">
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-black/50 backdrop-blur-md text-xs text-white/60">
            <Layers className="w-3 h-3" />
            {collection.count.toLocaleString()}
          </div>
        </div>

        {/* Featured star */}
        {collection.featured && (
          <div className="absolute top-4 left-4">
            <div className="px-2 py-1 rounded-lg bg-[#E8702A]/20 border border-[#E8702A]/40 text-[#E8702A] text-xs font-medium">
              Featured
            </div>
          </div>
        )}

        {/* Animated border */}
        <motion.div
          className="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-[#E8702A] to-[#f0a060]"
          animate={{ width: hovered ? '100%' : '0%' }}
          transition={{ duration: 0.4, ease: [0.25, 0.4, 0.25, 1] }}
        />
      </div>
    </motion.article>
  )
}

export default function Collections() {
  const [activeFilter, setActiveFilter] = useState<'all' | CollectionCategory>('all')

  const filtered = useMemo(
    () =>
      activeFilter === 'all'
        ? COLLECTIONS
        : COLLECTIONS.filter((c) => c.category === activeFilter),
    [activeFilter],
  )

  return (
    <PageTransition>
      <main className="min-h-screen bg-[#050505]">
        {/* Header */}
        <div className="relative pt-32 pb-16 overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(232,112,42,0.06),transparent_60%)]" />
          <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
            <SectionHeader
              eyebrow="Archive"
              title="The Geological"
              titleItalic="Collections"
              description="Six curated archives spanning every domain of Earth's geological heritage — minerals, fossils, crystals, and more."
            />
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 lg:px-8 pb-32">
          {/* Filter bar */}
          <div className="flex flex-wrap items-center gap-2 mb-10">
            <Filter className="w-4 h-4 text-white/30 mr-1" />
            {ALL_CATEGORIES.map(({ id, label }) => (
              <button
                key={id}
                onClick={() => setActiveFilter(id)}
                className={cn(
                  'px-4 py-2 rounded-xl text-sm border transition-all',
                  id === activeFilter
                    ? 'bg-[#E8702A]/15 border-[#E8702A]/30 text-white'
                    : 'border-white/8 text-white/45 hover:text-white hover:border-white/16',
                )}
              >
                {label}
              </button>
            ))}
          </div>

          {/* Masonry grid */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeFilter}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="masonry-grid"
              role="list"
            >
              {filtered.map((collection) => (
                <CollectionHeroCard key={collection.id} collection={collection} />
              ))}
            </motion.div>
          </AnimatePresence>

          {filtered.length === 0 && (
            <div className="text-center py-24 text-white/30">
              <p className="text-lg">No collections found.</p>
            </div>
          )}
        </div>
      </main>
    </PageTransition>
  )
}
