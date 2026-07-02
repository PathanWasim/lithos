import {
  createContext,
  useContext,
  useState,
  useCallback,
  useMemo,
  type ReactNode,
} from 'react'
import type { SearchResult } from '@/types'
import { ROCK_TYPES } from '@/data/rocks'
import { COLLECTIONS } from '@/data/collections'
import { GEOLOGIC_TIMELINE } from '@/data/timeline'
import { GEO_HOTSPOTS } from '@/data/hotspots'

interface SearchContextType {
  isOpen: boolean
  query: string
  results: SearchResult[]
  openSearch: () => void
  closeSearch: () => void
  setQuery: (q: string) => void
}

const SearchContext = createContext<SearchContextType | null>(null)

export function useSearch(): SearchContextType {
  const ctx = useContext(SearchContext)
  if (!ctx) throw new Error('useSearch must be used within SearchProvider')
  return ctx
}

// Build a flat search index from all data
function buildIndex(): SearchResult[] {
  const results: SearchResult[] = []

  ROCK_TYPES.forEach((r) => {
    results.push({
      id: r.id,
      type: 'rock',
      title: r.name,
      description: r.description,
      image: r.image,
      href: `/explorer#${r.id}`,
    })
  })

  COLLECTIONS.forEach((c) => {
    results.push({
      id: c.id,
      type: 'mineral',
      title: c.name,
      description: c.description,
      image: c.image,
      href: `/collections#${c.id}`,
    })
  })

  GEOLOGIC_TIMELINE.forEach((p) => {
    results.push({
      id: p.id,
      type: 'timeline',
      title: p.name,
      description: p.description,
      image: p.image,
      href: `/timeline#${p.id}`,
    })
  })

  GEO_HOTSPOTS.forEach((h) => {
    results.push({
      id: h.id,
      type: 'location',
      title: h.name,
      description: h.description,
      image: h.image,
      href: `/#earth`,
    })
  })

  return results
}

const SEARCH_INDEX = buildIndex()

interface SearchProviderProps {
  children: ReactNode
}

export function SearchProvider({ children }: SearchProviderProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [query, setQuery] = useState('')

  const openSearch = useCallback(() => setIsOpen(true), [])
  const closeSearch = useCallback(() => {
    setIsOpen(false)
    setQuery('')
  }, [])

  const results = useMemo<SearchResult[]>(() => {
    if (query.trim().length < 2) return []
    const q = query.toLowerCase()
    return SEARCH_INDEX.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q),
    ).slice(0, 8)
  }, [query])

  return (
    <SearchContext.Provider
      value={{ isOpen, query, results, openSearch, closeSearch, setQuery }}
    >
      {children}
    </SearchContext.Provider>
  )
}
