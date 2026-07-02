import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, X, ArrowRight, Mountain, Gem, Layers, MapPin, Clock } from 'lucide-react'
import { useSearch } from '@/contexts/SearchContext'
import type { SearchResult } from '@/types'

const typeConfig = {
  mineral: { icon: Gem, label: 'Mineral' },
  fossil: { icon: Layers, label: 'Fossil' },
  rock: { icon: Mountain, label: 'Rock' },
  location: { icon: MapPin, label: 'Location' },
  timeline: { icon: Clock, label: 'Era' },
} as const

function ResultItem({
  result,
  onSelect,
}: {
  result: SearchResult
  onSelect: () => void
}) {
  const config = typeConfig[result.type]
  const Icon = config.icon

  return (
    <motion.button
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      onClick={onSelect}
      className="w-full flex items-center gap-4 p-3 rounded-xl hover:bg-white/6 transition-colors group text-left"
    >
      {result.image ? (
        <img
          src={result.image}
          alt={result.title}
          className="w-12 h-12 rounded-lg object-cover shrink-0"
          loading="lazy"
        />
      ) : (
        <div className="w-12 h-12 rounded-lg bg-white/6 flex items-center justify-center shrink-0">
          <Icon className="w-5 h-5 text-white/40" />
        </div>
      )}

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-0.5">
          <span className="text-white text-sm font-medium truncate">{result.title}</span>
          <span className="shrink-0 text-xs text-white/30 bg-white/6 px-2 py-0.5 rounded-md">
            {config.label}
          </span>
        </div>
        <p className="text-white/40 text-xs truncate">{result.description}</p>
      </div>

      <ArrowRight className="w-4 h-4 text-white/20 group-hover:text-[#E8702A] transition-colors shrink-0" />
    </motion.button>
  )
}

export function SearchOverlay() {
  const { isOpen, query, results, closeSearch, setQuery } = useSearch()
  const inputRef = useRef<HTMLInputElement>(null)
  const navigate = useNavigate()

  // Focus input when opened
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100)
    }
  }, [isOpen])

  // Close on Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeSearch()
    }
    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown)
      return () => document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, closeSearch])

  // Open on Cmd+K / Ctrl+K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        if (isOpen) closeSearch()
        else {
          // openSearch called from outside
        }
      }
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, closeSearch])

  const handleSelect = (result: SearchResult) => {
    closeSearch()
    navigate(result.href)
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[100] bg-black/70 backdrop-blur-sm"
            onClick={closeSearch}
            aria-hidden="true"
          />

          {/* Panel */}
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.97 }}
            transition={{ duration: 0.25, ease: [0.25, 0.4, 0.25, 1] }}
            className="fixed top-20 left-1/2 -translate-x-1/2 z-[101] w-full max-w-xl px-4"
            role="dialog"
            aria-modal="true"
            aria-label="Search"
          >
            <div className="bg-[#111]/95 backdrop-blur-2xl border border-white/10 rounded-2xl overflow-hidden shadow-[0_24px_80px_rgba(0,0,0,0.6)]">
              {/* Input */}
              <div className="flex items-center gap-3 px-4 py-4 border-b border-white/8">
                <Search className="w-5 h-5 text-white/40 shrink-0" />
                <input
                  ref={inputRef}
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search rocks, minerals, fossils, locations..."
                  className="flex-1 bg-transparent text-white placeholder-white/25 text-sm outline-none"
                  aria-label="Search geology database"
                />
                {query && (
                  <button
                    onClick={() => setQuery('')}
                    aria-label="Clear search"
                    className="text-white/30 hover:text-white/70 transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              {/* Results */}
              <div className="p-2 max-h-[60vh] overflow-y-auto no-scrollbar">
                {results.length > 0 ? (
                  <>
                    <p className="text-white/25 text-xs px-3 py-2">
                      {results.length} result{results.length !== 1 ? 's' : ''}
                    </p>
                    {results.map((result, i) => (
                      <motion.div
                        key={result.id}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.04 }}
                      >
                        <ResultItem
                          result={result}
                          onSelect={() => handleSelect(result)}
                        />
                      </motion.div>
                    ))}
                  </>
                ) : query.length >= 2 ? (
                  <div className="px-4 py-8 text-center">
                    <p className="text-white/30 text-sm">No results for "{query}"</p>
                    <p className="text-white/20 text-xs mt-1">
                      Try searching for rock types, minerals, or geological eras
                    </p>
                  </div>
                ) : (
                  <div className="px-4 py-6">
                    <p className="text-white/20 text-xs uppercase tracking-widest mb-3">
                      Quick Access
                    </p>
                    <div className="grid grid-cols-2 gap-2">
                      {[
                        { label: 'Rock Types', icon: Mountain, href: '/explorer' },
                        { label: 'Minerals', icon: Gem, href: '/collections' },
                        { label: 'Fossils', icon: Layers, href: '/collections' },
                        { label: 'Timeline', icon: Clock, href: '/timeline' },
                      ].map(({ label, icon: Icon, href }) => (
                        <button
                          key={label}
                          onClick={() => {
                            closeSearch()
                            navigate(href)
                          }}
                          className="flex items-center gap-2.5 p-3 rounded-xl bg-white/4 hover:bg-white/8 transition-colors text-left"
                        >
                          <Icon className="w-4 h-4 text-[#E8702A]" />
                          <span className="text-white/60 text-sm">{label}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Footer */}
              <div className="flex items-center gap-4 px-4 py-3 border-t border-white/6 text-white/20 text-xs">
                <span className="flex items-center gap-1">
                  <kbd className="px-1.5 py-0.5 bg-white/6 rounded text-xs">↵</kbd>
                  Select
                </span>
                <span className="flex items-center gap-1">
                  <kbd className="px-1.5 py-0.5 bg-white/6 rounded text-xs">Esc</kbd>
                  Close
                </span>
                <span className="flex items-center gap-1 ml-auto">
                  <kbd className="px-1.5 py-0.5 bg-white/6 rounded text-xs">⌘K</kbd>
                  Open
                </span>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
