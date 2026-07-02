import { motion } from 'framer-motion'
import { Mountain, Globe, Microscope, BookOpen, Mail, ExternalLink, AtSign } from 'lucide-react'
import { PageTransition } from '@/components/layout/PageTransition'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { GlassPanel } from '@/components/ui/GlassPanel'
import { useInView } from '@/hooks/useInView'
import { Newsletter } from '@/components/sections/Newsletter'

const TEAM = [
  {
    name: 'Dr. Elena Vasquez',
    role: 'Chief Geologist',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80',
    bio: 'PhD in Structural Geology from MIT. 18 years of field research across 6 continents.',
    socials: { twitter: '#', github: '#', email: '#' },
  },
  {
    name: 'Dr. James Osei',
    role: 'Paleontologist',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80',
    bio: 'Specializes in Cambrian fauna. Discovered 3 new fossil species in the Burgess Shale.',
    socials: { twitter: '#', github: '#', email: '#' },
  },
  {
    name: 'Dr. Yuki Nakamura',
    role: 'Mineralogist',
    image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400&q=80',
    bio: 'Author of "Crystal Systems: A Visual Atlas." Expert in rare earth mineral identification.',
    socials: { twitter: '#', github: '#', email: '#' },
  },
  {
    name: 'Marcus Webb',
    role: 'Creative Director',
    image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&q=80',
    bio: 'Former National Geographic photo editor. Makes science visually irresistible.',
    socials: { twitter: '#', github: '#', email: '#' },
  },
]

const VALUES = [
  {
    icon: Microscope,
    title: 'Scientific Accuracy',
    description:
      'Every fact is reviewed by practicing geologists and cross-referenced with peer-reviewed literature.',
  },
  {
    icon: Globe,
    title: 'Global Perspective',
    description:
      'Our collection spans 147 countries, representing the full geological diversity of Earth.',
  },
  {
    icon: BookOpen,
    title: 'Open Knowledge',
    description:
      'We believe geological literacy should be accessible to everyone — not locked behind paywalls.',
  },
  {
    icon: Mountain,
    title: 'Field First',
    description:
      'Our team does active fieldwork. The specimens you see here were documented by scientists in the field.',
  },
]

function TeamMember({
  member,
  index,
}: {
  member: (typeof TEAM)[0]
  index: number
}) {
  const { ref, inView } = useInView({ threshold: 0.1 })

  return (
    <motion.article
      ref={ref as React.RefObject<HTMLElement>}
      initial={{ opacity: 0, y: 32 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.25, 0.4, 0.25, 1] }}
      className="group"
    >
      <GlassPanel className="p-6 h-full" rounded="2xl">
        <div className="flex items-start gap-4 mb-4">
          <img
            src={member.image}
            alt={member.name}
            className="w-16 h-16 rounded-2xl object-cover"
            loading="lazy"
          />
          <div>
            <h3 className="text-white font-medium">{member.name}</h3>
            <p className="text-[#E8702A] text-sm">{member.role}</p>
          </div>
        </div>
        <p className="text-white/50 text-sm leading-relaxed mb-4">{member.bio}</p>
        <div className="flex items-center gap-3">
          <a
            href={member.socials.twitter}
            aria-label={`${member.name} on social`}
            className="text-white/25 hover:text-white transition-colors"
          >
            <AtSign className="w-4 h-4" />
          </a>
          <a
            href={member.socials.github}
            aria-label={`${member.name} on GitHub`}
            className="text-white/25 hover:text-white transition-colors"
          >
            <ExternalLink className="w-4 h-4" />
          </a>
          <a
            href={`mailto:${member.socials.email}`}
            aria-label={`Email ${member.name}`}
            className="text-white/25 hover:text-white transition-colors"
          >
            <Mail className="w-4 h-4" />
          </a>
        </div>
      </GlassPanel>
    </motion.article>
  )
}

export default function About() {
  return (
    <PageTransition>
      <main className="min-h-screen bg-[#050505]">
        {/* Hero */}
        <div className="relative pt-32 pb-24 overflow-hidden">
          <div className="absolute inset-0">
            <img
              src="https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=1600&q=80"
              alt="Geology laboratory"
              className="w-full h-full object-cover opacity-15"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#050505]/60 to-[#050505]" />
          </div>

          <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="max-w-3xl"
            >
              <span className="text-[#E8702A] text-xs font-semibold uppercase tracking-[0.2em] block mb-4">
                About LITHOS
              </span>
              <h1 className="text-5xl md:text-7xl font-light text-white tracking-tight mb-6 leading-[1.05]">
                We make Earth's{' '}
                <em className="font-serif not-italic text-[#E8702A]">
                  history
                </em>{' '}
                tangible.
              </h1>
              <p className="text-white/55 text-xl leading-relaxed">
                LITHOS was built by geologists, paleontologists, and designers
                who believe that understanding our planet's 4.6 billion year
                history is fundamental to understanding ourselves.
              </p>
            </motion.div>
          </div>
        </div>

        {/* Mission statement */}
        <div className="py-24 bg-[#0a0a0a]">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="max-w-4xl mx-auto text-center">
              <motion.blockquote
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="text-3xl md:text-4xl font-light text-white/80 leading-relaxed italic"
              >
                "The stone we walk on carries the memory of oceans that
                predate life. Every rock is a chapter in a story that
                dwarfs everything humans have ever built."
              </motion.blockquote>
              <p className="text-white/30 text-sm mt-6">
                — Dr. Elena Vasquez, Chief Geologist
              </p>
            </div>
          </div>
        </div>

        {/* Values */}
        <div className="py-24">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <SectionHeader
              eyebrow="Our Principles"
              title="What We"
              titleItalic="Stand For"
              className="mb-16"
            />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {VALUES.map((value, i) => {
                const Icon = value.icon
                return (
                  <motion.div
                    key={value.title}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                    viewport={{ once: true }}
                    className="p-6 rounded-2xl bg-[#111] border border-white/6"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#E8702A]/10 flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5 text-[#E8702A]" />
                    </div>
                    <h3 className="text-white font-medium mb-2">{value.title}</h3>
                    <p className="text-white/45 text-sm leading-relaxed">
                      {value.description}
                    </p>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </div>

        {/* Team */}
        <div className="py-24 bg-[#0a0a0a]" id="team">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <SectionHeader
              eyebrow="The Team"
              title="Scientists &"
              titleItalic="Storytellers"
              description="A small but fierce team of experts who spend equal time in the field and at the keyboard."
              className="mb-16"
            />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {TEAM.map((member, i) => (
                <TeamMember key={member.name} member={member} index={i} />
              ))}
            </div>
          </div>
        </div>

        {/* Press / Contact */}
        <div className="py-24" id="contact">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <GlassPanel className="p-8" rounded="3xl" id="press">
                <h2 className="text-white text-2xl font-light mb-3">Press</h2>
                <p className="text-white/45 text-sm leading-relaxed mb-6">
                  For media inquiries, partnership opportunities, or press kits,
                  please reach out to our communications team.
                </p>
                <a
                  href="mailto:press@lithos.earth"
                  className="inline-flex items-center gap-2 text-[#E8702A] text-sm font-medium hover:gap-3 transition-all"
                >
                  <Mail className="w-4 h-4" />
                  press@lithos.earth
                </a>
              </GlassPanel>

              <GlassPanel className="p-8" rounded="3xl">
                <h2 className="text-white text-2xl font-light mb-3">
                  Research Collaboration
                </h2>
                <p className="text-white/45 text-sm leading-relaxed mb-6">
                  Are you a geologist or institution interested in contributing
                  to the LITHOS archive? We'd love to hear from you.
                </p>
                <a
                  href="mailto:research@lithos.earth"
                  className="inline-flex items-center gap-2 text-[#E8702A] text-sm font-medium hover:gap-3 transition-all"
                >
                  <Mail className="w-4 h-4" />
                  research@lithos.earth
                </a>
              </GlassPanel>
            </div>
          </div>
        </div>

        <Newsletter />
      </main>
    </PageTransition>
  )
}
