import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { Clock, ArrowRight, BookOpen, Tag } from 'lucide-react'
import { LEARN_ARTICLES } from '@/data/learn'
import { PageTransition } from '@/components/layout/PageTransition'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { Badge } from '@/components/ui/Badge'
import { useInView } from '@/hooks/useInView'
import type { LearnArticle } from '@/types'
import { cn } from '@/lib/utils'

const ALL_CATEGORIES = [
  'All',
  'Earth Science',
  'Mineralogy',
  'Paleontology',
  'Petrology',
]

function FeaturedCard({ article }: { article: LearnArticle }) {
  const { ref, inView } = useInView({ threshold: 0.1 })

  return (
    <motion.article
      ref={ref as React.RefObject<HTMLElement>}
      initial={{ opacity: 0, y: 32 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease: [0.25, 0.4, 0.25, 1] }}
      className="group relative rounded-3xl overflow-hidden cursor-pointer border border-white/6 hover:border-white/12 transition-colors bg-[#111]"
    >
      {/* Image */}
      <div className="relative h-64 overflow-hidden">
        <motion.img
          src={article.image}
          alt={article.title}
          className="w-full h-full object-cover"
          whileHover={{ scale: 1.06 }}
          transition={{ duration: 0.6 }}
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#111] via-transparent to-transparent" />
        <div className="absolute top-4 left-4">
          <Badge variant="accent">{article.category}</Badge>
        </div>
      </div>

      <div className="p-6">
        <div className="flex items-center gap-3 text-white/30 text-xs mb-3">
          <Clock className="w-3.5 h-3.5" />
          <span>{article.readTime} min read</span>
        </div>

        <h2 className="text-white text-xl font-medium mb-2 group-hover:text-[#E8702A] transition-colors leading-tight">
          {article.title}
        </h2>
        <p className="text-white/50 text-sm leading-relaxed mb-4">
          {article.excerpt}
        </p>

        <div className="flex flex-wrap gap-1.5 mb-4">
          {article.tags.map((tag) => (
            <Badge key={tag} variant="outline" className="text-xs">
              {tag}
            </Badge>
          ))}
        </div>

        <div className="flex items-center gap-2 text-[#E8702A] text-sm font-medium group-hover:gap-3 transition-all">
          Read Article
          <ArrowRight className="w-4 h-4" />
        </div>
      </div>
    </motion.article>
  )
}

function ArticleRow({ article, index }: { article: LearnArticle; index: number }) {
  const { ref, inView } = useInView({ threshold: 0.1 })

  return (
    <motion.article
      ref={ref as React.RefObject<HTMLElement>}
      initial={{ opacity: 0, x: -20 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.06, ease: [0.25, 0.4, 0.25, 1] }}
      className="group flex gap-5 p-4 rounded-2xl hover:bg-white/3 transition-colors cursor-pointer border border-transparent hover:border-white/6"
    >
      <div className="w-20 h-20 rounded-xl overflow-hidden shrink-0">
        <img
          src={article.image}
          alt={article.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <Badge variant="accent" className="text-[10px]">
            {article.category}
          </Badge>
          <span className="text-white/25 text-xs flex items-center gap-1">
            <Clock className="w-3 h-3" />
            {article.readTime} min
          </span>
        </div>
        <h3 className="text-white text-sm font-medium group-hover:text-[#E8702A] transition-colors leading-snug mb-1">
          {article.title}
        </h3>
        <p className="text-white/40 text-xs leading-relaxed line-clamp-2">
          {article.excerpt}
        </p>
      </div>

      <ArrowRight className="w-4 h-4 text-white/15 group-hover:text-[#E8702A] shrink-0 mt-1 transition-colors" />
    </motion.article>
  )
}

export default function Learn() {
  const [activeCategory, setActiveCategory] = useState('All')

  const filtered = useMemo(
    () =>
      activeCategory === 'All'
        ? LEARN_ARTICLES
        : LEARN_ARTICLES.filter((a) => a.category === activeCategory),
    [activeCategory],
  )

  const featuredArticles = filtered.filter((a) => a.featured)

  return (
    <PageTransition>
      <main className="min-h-screen bg-[#050505]">
        {/* Hero */}
        <div className="relative pt-32 pb-16 overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(232,112,42,0.07),transparent_60%)]" />
          <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
            <SectionHeader
              eyebrow="Knowledge"
              title="Learn"
              titleItalic="Geology"
              description="Deep-dive articles from geologists, paleontologists, and mineralogists — written for the curious mind."
            />
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 lg:px-8 pb-32">
          {/* Category filter */}
          <div className="flex flex-wrap items-center gap-2 mb-12">
            <Tag className="w-4 h-4 text-white/30 mr-1" />
            {ALL_CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={cn(
                  'px-4 py-2 rounded-xl text-sm border transition-all',
                  cat === activeCategory
                    ? 'bg-[#E8702A]/15 border-[#E8702A]/30 text-white'
                    : 'border-white/8 text-white/45 hover:text-white hover:border-white/16',
                )}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Featured articles — 2/3 width */}
            <div className="lg:col-span-2">
              {featuredArticles.length > 0 && (
                <div className="mb-8">
                  <div className="flex items-center gap-2 mb-6">
                    <BookOpen className="w-4 h-4 text-[#E8702A]" />
                    <h2 className="text-white/60 text-sm font-medium uppercase tracking-wider">
                      Featured
                    </h2>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {featuredArticles.map((article) => (
                      <FeaturedCard key={article.id} article={article} />
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Sidebar — all articles as rows */}
            <div className="lg:col-span-1">
              <div className="flex items-center gap-2 mb-6">
                <h2 className="text-white/60 text-sm font-medium uppercase tracking-wider">
                  All Articles
                </h2>
              </div>
              <div className="space-y-2">
                {filtered.map((article, i) => (
                  <ArticleRow key={article.id} article={article} index={i} />
                ))}
              </div>
            </div>
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-24 text-white/30">
              <BookOpen className="w-10 h-10 mx-auto mb-4 opacity-30" />
              <p>No articles in this category yet.</p>
            </div>
          )}
        </div>
      </main>
    </PageTransition>
  )
}
