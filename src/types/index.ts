// ============================================================
// LITHOS — Global Type Definitions
// ============================================================

export interface GeoHotspot {
  id: string
  name: string
  lat: number
  lon: number
  type: 'volcano' | 'formation' | 'minerals' | 'fossil' | 'mountain'
  description: string
  elevation: string
  age: string
  minerals: string[]
  facts: string[]
  image: string
}

export interface RockType {
  id: string
  name: string
  category: 'igneous' | 'sedimentary' | 'metamorphic'
  formation: string
  hardness: number
  composition: string[]
  texture: string
  examples: string[]
  image: string
  color: string
  description: string
}

export interface GeologicPeriod {
  id: string
  name: string
  era: string
  startMya: number
  endMya: number
  description: string
  events: string[]
  image: string
  color: string
  icon: string
  lifeforms: string[]
}

export interface Collection {
  id: string
  name: string
  category: CollectionCategory
  description: string
  image: string
  count: number
  featured: boolean
  tags: string[]
}

export type CollectionCategory =
  | 'minerals'
  | 'fossils'
  | 'meteorites'
  | 'volcanoes'
  | 'mountains'
  | 'crystals'

export interface Statistic {
  id: string
  value: string
  label: string
  description: string
  suffix?: string
}

export interface Testimonial {
  id: string
  quote: string
  author: string
  role: string
  institution: string
  avatar: string
}

export interface LearnArticle {
  id: string
  title: string
  excerpt: string
  category: string
  readTime: number
  image: string
  featured: boolean
  tags: string[]
}

export interface SearchResult {
  id: string
  type: 'mineral' | 'fossil' | 'rock' | 'location' | 'timeline'
  title: string
  description: string
  image?: string
  href: string
}

export interface NavLink {
  label: string
  href: string
}

export interface MousePosition {
  x: number
  y: number
}

export interface ScrollState {
  y: number
  direction: 'up' | 'down'
  isAtTop: boolean
}
