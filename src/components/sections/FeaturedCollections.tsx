import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Layers } from 'lucide-react'
import { useInView } from '@/hooks/useInView'
import { COLLECTIONS } from '@/data/collections'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import type { Collection, CollectionCategory } from '@/types'

const CATEGORY_LABELS: Record<CollectionCategory, string> = {
  minerals: 'Minerals',
  fossils: 'Fossils',
  meteorites: 'Meteorites',
  volcanoes: 'Volcanoes',
  mountains: 'Mountains',
  crystals: 'Crystals',
}

function CollectionCard({
  collection,
  index,
}: {
  collection: Collection
  index: number
}) {
  const [hovered, setHovered] = useState(false)
  const { ref, inView } = useInView({ threshold: 0.1 })

  return (
    <motion.article
      ref={ref as React.RefObject<HTMLElement>}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.7,
        delay: index * 0.1,
        ease: [0.25, 0.4, 0.25, 1],
      }}
      className="masonry-item"
    >
      <Link
        to={`/collections#${collection.id}`}
        className="group block relative overflow-hidden rounded-3xl bg-[#171717] border border-white/6 cursor-pointer"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        aria-label={`View ${collection.name} collection`}
      >
        {/* Image */}
        <div
          className={`relative overflow-hidden ${
            index % 3 === 0 ? 'h-72' : index % 3 === 1 ? 'h-56' : 'h-64'
          }`}
        >
          <motion.img
            src={collection.image}
            alt={collection.name}
            className="w-full h-full object-cover"
            animate={hovered ? { scale: 1.08 } : { scale: 1 }}
            transition={{ duration: 0.7, ease: [0.25, 0.4, 0.25, 1] }}
            loading="lazy"
          />

          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#171717] via-[#171717]/20 to-transparent" />

          {/* Hover overlay */}
          <motion.div
            className="absolute inset-0 bg-[#E8702A]/10"
            animate={{ opacity: hovered ? 1 : 0 }}
            transition={{ duration: 0.3 }}
          />

          {/* Count badge */}
          <div className="absolute top-4 right-4">
            <Badge variant="glass">
              <Layers className="w-3 h-3 mr-1" />
              {collection.count.toLocaleString()}
            </Badge>
          </div>

          {/* Category badge */}
          <div className="absolute top-4 left-4">
            <Badge variant="accent">
              {CATEGORY_LABELS[collection.category]}
            </Badge>
          </div>
        </div>

        {/* Content */}
        <div className="p-5">
          <h3 className="text-white font-medium text-xl mb-2 group-hover:text-[#E8702A] transition-colors">
            {collection.name}
          </h3>
          <p className="text-white/50 text-sm leading-relaxed mb-4">
            {collection.description}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-1.5 mb-4">
            {collection.tags.map((tag) => (
              <Badge key={tag} variant="outline" className="text-xs">
                {tag}
              </Badge>
            ))}
          </div>

          {/* View link */}
          <div className="flex items-center justify-between">
            <span className="text-white/30 text-xs">{collection.count.toLocaleString()} specimens</span>
            <motion.div
              animate={hovered ? { x: 4 } : { x: 0 }}
              transition={{ duration: 0.2 }}
              className="flex items-center gap-1 text-[#E8702A] text-xs font-medium"
            >
              Explore
              <ArrowRight className="w-3 h-3" />
            </motion.div>
          </div>
        </div>

        {/* Animated bottom border */}
        <motion.div
          className="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-[#E8702A] to-[#f0a060]"
          animate={{ width: hovered ? '100%' : '0%' }}
          transition={{ duration: 0.4, ease: [0.25, 0.4, 0.25, 1] }}
        />
      </Link>
    </motion.article>
  )
}

export function FeaturedCollections() {
  return (
    <section className="py-32 bg-[#050505]" aria-labelledby="collections-heading">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-8 mb-16">
          <SectionHeader
            eyebrow="Collections"
            title="Explore the"
            titleItalic="Archive"
            description="Six curated collections spanning minerals, fossils, meteorites, and more — each specimen documented with scientific precision."
            align="left"
          />

          <Button
            variant="outline"
            size="md"
            icon={<ArrowRight className="w-4 h-4" />}
          >
            <Link to="/collections">View All</Link>
          </Button>
        </div>

        {/* Masonry grid */}
        <div className="masonry-grid" role="list">
          {COLLECTIONS.map((collection, i) => (
            <CollectionCard key={collection.id} collection={collection} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
