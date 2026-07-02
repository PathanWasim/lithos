import type { Statistic, Testimonial } from '@/types'

export const STATISTICS: Statistic[] = [
  {
    id: 'specimens',
    value: '4,200',
    label: 'Specimens Catalogued',
    description: 'Hand-curated geological specimens from every major formation',
    suffix: '+',
  },
  {
    id: 'locations',
    value: '147',
    label: 'Countries Represented',
    description: 'Geological samples sourced from across every continent',
    suffix: '',
  },
  {
    id: 'age',
    value: '4.6',
    label: 'Billion Years of History',
    description: 'From the Hadean Eon to the modern Anthropocene',
    suffix: 'Ga',
  },
  {
    id: 'researchers',
    value: '380',
    label: 'Contributing Scientists',
    description: 'Geologists, paleontologists, and mineralogists worldwide',
    suffix: '+',
  },
]

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'tm-1',
    quote: 'LITHOS has completely transformed how I teach introductory geology. The interactive Earth and timeline make abstract concepts viscerally real for students who\'ve never held a rock before.',
    author: 'Dr. Sarah Okonkwo',
    role: 'Associate Professor of Geology',
    institution: 'University of Edinburgh',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80',
  },
  {
    id: 'tm-2',
    quote: 'The mineral database is extraordinary. I\'ve found specimens here that I hadn\'t seen documented anywhere else — and the 3D visualizations are the best I\'ve encountered on any platform.',
    author: 'Prof. Hiroshi Tanaka',
    role: 'Senior Mineralogist',
    institution: 'National Museum of Nature and Science, Tokyo',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80',
  },
  {
    id: 'tm-3',
    quote: 'As a field geologist, I\'m skeptical of digital tools. But the timeline section is simply magnificent — I use it in every presentation to show clients what we\'re actually drilling through.',
    author: 'Amara Diallo',
    role: 'Senior Field Geologist',
    institution: 'Rio Tinto Exploration',
    avatar: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=200&q=80',
  },
]
