import { NavLink } from 'react-router-dom'
import { Mountain, ExternalLink, Rss, AtSign } from 'lucide-react'
import { motion } from 'framer-motion'
import { useInView } from '@/hooks/useInView'

const FOOTER_LINKS = {
  Explore: [
    { label: 'Rock Explorer', href: '/explorer' },
    { label: 'Collections', href: '/collections' },
    { label: 'Timeline', href: '/timeline' },
    { label: 'Interactive Earth', href: '/#earth' },
  ],
  Learn: [
    { label: 'Articles', href: '/learn' },
    { label: 'Rock Types', href: '/explorer' },
    { label: 'Mineral Database', href: '/collections' },
    { label: 'Geological Eras', href: '/timeline' },
  ],
  Company: [
    { label: 'About', href: '/about' },
    { label: 'Research Team', href: '/about#team' },
    { label: 'Press', href: '/about#press' },
    { label: 'Contact', href: '/about#contact' },
  ],
}

const SOCIAL = [
  { icon: AtSign, label: 'Social', href: 'https://twitter.com' },
  { icon: Rss, label: 'RSS', href: '#' },
  { icon: ExternalLink, label: 'GitHub', href: 'https://github.com' },
]

export function Footer() {
  const { ref, inView } = useInView<HTMLElement>({ threshold: 0.1 })

  return (
    <footer
      ref={ref}
      className="relative bg-[#050505] border-t border-white/6 overflow-hidden"
      role="contentinfo"
    >
      {/* Ambient background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[#E8702A]/4 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 pt-20 pb-8">
        {/* Top section */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 mb-16">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2"
          >
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-lg bg-[#E8702A]/15 border border-[#E8702A]/30 flex items-center justify-center">
                <Mountain className="w-4 h-4 text-[#E8702A]" strokeWidth={1.5} />
              </div>
              <span className="text-white font-semibold tracking-[0.15em] text-sm uppercase">
                LITHOS
              </span>
            </div>
            <p className="text-white/45 text-sm leading-relaxed max-w-xs">
              A premium interactive platform exploring Earth's ancient geological
              formations, minerals, and the deep history of our planet.
            </p>
            <div className="flex items-center gap-3 mt-6">
              {SOCIAL.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 rounded-xl bg-white/6 border border-white/8 flex items-center justify-center text-white/45 hover:text-white hover:bg-white/10 hover:border-white/15 transition-all"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </motion.div>

          {/* Links */}
          {Object.entries(FOOTER_LINKS).map(([category, links], colIdx) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 + colIdx * 0.08 }}
            >
              <h3 className="text-white/90 text-sm font-semibold tracking-wide mb-4">
                {category}
              </h3>
              <ul className="space-y-3">
                {links.map(({ label, href }) => (
                  <li key={label}>
                    <NavLink
                      to={href}
                      className="text-white/40 text-sm hover:text-white/80 transition-colors"
                    >
                      {label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Bottom bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-white/6"
        >
          <p className="text-white/25 text-xs">
            © {new Date().getFullYear()} LITHOS. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {['Privacy Policy', 'Terms of Service', 'Cookies'].map((item) => (
              <a
                key={item}
                href="#"
                className="text-white/25 text-xs hover:text-white/50 transition-colors"
              >
                {item}
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </footer>
  )
}
