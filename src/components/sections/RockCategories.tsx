import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, Flame, Layers, Gem } from 'lucide-react'
import { useInView } from '@/hooks/useInView'
import { ROCK_TYPES } from '@/data/rocks'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { Badge } from '@/components/ui/Badge'
import type { RockType } from '@/types'

const CATEGORIES = ['igneous', 'sedimentary', 'metamorphic'] as const

const categoryConfig = {
  igneous: {
    icon: Flame,
    label: 'Igneous',
    description: 'Born of fire — rocks formed from cooled magma or lava',
    color: '#ff5533',
  },
  sedimentary: {
    icon: Layers,
    label: 'Sedimentary',
    description: 'Layers of Earth\'s history compressed into stone over millennia',
    color: '#ddaa44',
  },
  metamorphic: {
    icon: Gem,
    label: 'Metamorphic',
    description: 'Transformed by heat and pressure deep within the crust',
    color: '#6677ff',
  },
}

function RockCard({ rock, index }: { rock: RockType; index: number }) {
  const [hovered, setHovered] = useState(false)

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 24 }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.25, 0.4, 0.25, 1] }}
      className="relative group"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <Link
        to={`/explorer#${rock.id}`}
        className="block bg-[#111] border border-white/6 rounded-2xl overflow-hidden hover:border-white/12 transition-colors"
      >
        {/* Image */}
        <div className="relative h-48 overflow-hidden">
          <motion.img
            src={rock.image}
            alt={rock.name}
            className="w-full h-full object-cover"
            animate={hovered ? { scale: 1.07 } : { scale: 1 }}
            transition={{ duration: 0.6, ease: [0.25, 0.4, 0.25, 1] }}
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#111] via-transparent to-transparent" />

          {/* Hardness indicator */}
          <div className="absolute top-3 right-3">
            <div className="px-2.5 py-1 rounded-lg bg-black/50 backdrop-blur-md text-xs text-white/70 font-medium">
              {rock.hardness} Mohs
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-4">
          <div className="flex items-start justify-between mb-2">
            <h3 className="text-white font-medium text-lg group-hover:text-[#E8702A] transition-colors">
              {rock.name}
            </h3>
            <motion.div
              animate={hovered ? { x: 3, opacity: 1 } : { x: 0, opacity: 0 }}
              className="text-[#E8702A]"
            >
              <ArrowRight className="w-4 h-4" />
            </motion.div>
          </div>

          <p className="text-white/45 text-xs leading-relaxed mb-3 line-clamp-2">
            {rock.description}
          </p>

          <div className="flex flex-wrap gap-1.5">
            {rock.composition.slice(0, 3).map((comp) => (
              <Badge key={comp} variant="default" className="text-[10px]">
                {comp.split('(')[0].trim()}
              </Badge>
            ))}
          </div>
        </div>
      </Link>
    </motion.article>
  )
}

export function RockCategories() {
  const [activeCategory, setActiveCategory] = useState<typeof CATEGORIES[number]>('igneous')
  const { ref, inView } = useInView({ threshold: 0.1 })

  const filteredRocks = ROCK_TYPES.filter((r) => r.category === activeCategory)
  const config = categoryConfig[activeCategory]
  const Icon = config.icon

  return (
    <section
      className="py-32 bg-[#0a0a0a]"
      aria-labelledby="rocks-heading"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div
          ref={ref as React.RefObject<HTMLDivElement>}
          className="mb-12"
        >
          <SectionHeader
            eyebrow="Rock Types"
            title="Three Families"
            titleItalic="of Stone"
            description="Every rock on Earth belongs to one of three families, each with a distinct origin story written in geology."
            className="mb-10"
          />

          {/* Category tabs */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            {CATEGORIES.map((cat) => {
              const { icon: CatIcon, label, color } = categoryConfig[cat]
              const isActive = cat === activeCategory
              return (
                <motion.button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`flex items-center gap-2.5 px-5 py-3 rounded-2xl border text-sm font-medium transition-all duration-300 ${
                    isActive
                      ? 'text-white border-transparent'
                      : 'text-white/50 border-white/8 hover:text-white hover:border-white/16'
                  }`}
                  style={
                    isActive
                      ? {
                          backgroundColor: `${color}18`,
                          borderColor: `${color}40`,
                          boxShadow: `0 0 24px ${color}20`,
                        }
                      : {}
                  }
                >
                  <CatIcon
                    className="w-4 h-4"
                    style={{ color: isActive ? color : undefined }}
                  />
                  {label}
                </motion.button>
              )
            })}
          </div>
        </div>

        {/* Category description */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3 }}
            className="flex items-center gap-3 mb-8 p-4 rounded-2xl border border-white/6 bg-white/2"
          >
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
              style={{ backgroundColor: `${config.color}20` }}
            >
              <Icon className="w-5 h-5" style={{ color: config.color }} />
            </div>
            <div>
              <h3 className="text-white font-medium">{config.label} Rocks</h3>
              <p className="text-white/45 text-sm">{config.description}</p>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Rock cards */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredRocks.map((rock, i) => (
              <RockCard key={rock.id} rock={rock} index={i} />
            ))}
          </motion.div>
        </AnimatePresence>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6 }}
          className="flex justify-center mt-12"
        >
          <Link
            to="/explorer"
            className="inline-flex items-center gap-2 text-[#E8702A] text-sm font-medium hover:gap-3 transition-all"
          >
            View Rock Explorer
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
