import { useState, useCallback } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, Menu, X, Mountain } from 'lucide-react'
import { useScrollDirection } from '@/hooks/useScrollDirection'
import { useSearch } from '@/contexts/SearchContext'
import { cn } from '@/lib/utils'

const NAV_LINKS = [
  { label: 'Explorer', href: '/explorer' },
  { label: 'Collections', href: '/collections' },
  { label: 'Timeline', href: '/timeline' },
  { label: 'Learn', href: '/learn' },
  { label: 'About', href: '/about' },
]

export function Navigation() {
  const { direction, isAtTop } = useScrollDirection(20)
  const [mobileOpen, setMobileOpen] = useState(false)
  const { openSearch } = useSearch()
  const location = useLocation()

  const closeMobile = useCallback(() => setMobileOpen(false), [])

  const hidden = direction === 'down' && !isAtTop && !mobileOpen
  const transparent = isAtTop && !mobileOpen

  return (
    <>
      <motion.header
        animate={{ y: hidden ? -100 : 0 }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
          !transparent
            ? 'bg-[#050505]/80 backdrop-blur-2xl border-b border-white/6'
            : 'bg-transparent',
        )}
        role="banner"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <NavLink
              to="/"
              className="flex items-center gap-2.5 group"
              aria-label="LITHOS — Home"
            >
              <div className="w-8 h-8 rounded-lg bg-[#E8702A]/15 border border-[#E8702A]/30 flex items-center justify-center group-hover:bg-[#E8702A]/25 transition-colors">
                <Mountain className="w-4 h-4 text-[#E8702A]" strokeWidth={1.5} />
              </div>
              <span className="text-white font-semibold tracking-[0.15em] text-sm uppercase">
                LITHOS
              </span>
            </NavLink>

            {/* Desktop nav */}
            <nav
              className="hidden md:flex items-center gap-1"
              aria-label="Main navigation"
            >
              {NAV_LINKS.map((link) => {
                const isActive = location.pathname === link.href
                return (
                  <NavLink
                    key={link.href}
                    to={link.href}
                    className={cn(
                      'relative px-4 py-2 text-sm transition-colors duration-200 rounded-xl group',
                      isActive
                        ? 'text-white'
                        : 'text-white/55 hover:text-white',
                    )}
                  >
                    {link.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-indicator"
                        className="absolute inset-0 bg-white/6 rounded-xl"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                    <span className="absolute bottom-1 left-4 right-4 h-px bg-[#E8702A] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
                  </NavLink>
                )
              })}
            </nav>

            {/* Right actions */}
            <div className="flex items-center gap-2">
              <button
                onClick={openSearch}
                aria-label="Open search"
                className="w-9 h-9 flex items-center justify-center rounded-xl text-white/55 hover:text-white hover:bg-white/6 transition-colors"
              >
                <Search className="w-4 h-4" />
              </button>

              <NavLink
                to="/explorer"
                className="hidden md:inline-flex items-center px-4 py-2 bg-[#E8702A] text-white text-sm font-medium rounded-xl hover:bg-[#f07d35] transition-colors shadow-[0_0_20px_rgba(232,112,42,0.3)]"
              >
                Explore Now
              </NavLink>

              {/* Mobile hamburger */}
              <button
                onClick={() => setMobileOpen((o) => !o)}
                aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={mobileOpen}
                className="md:hidden w-9 h-9 flex items-center justify-center rounded-xl text-white/55 hover:text-white hover:bg-white/6 transition-colors"
              >
                {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-16 z-40 bg-[#050505]/95 backdrop-blur-2xl border-b border-white/8 md:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
          >
            <nav className="px-6 py-6 flex flex-col gap-1">
              {NAV_LINKS.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06, duration: 0.25 }}
                >
                  <NavLink
                    to={link.href}
                    onClick={closeMobile}
                    className={({ isActive }) =>
                      cn(
                        'flex items-center gap-3 px-4 py-3.5 rounded-xl text-base transition-colors',
                        isActive
                          ? 'bg-[#E8702A]/10 text-white border border-[#E8702A]/20'
                          : 'text-white/60 hover:text-white hover:bg-white/6',
                      )
                    }
                  >
                    {link.label}
                  </NavLink>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: NAV_LINKS.length * 0.06, duration: 0.25 }}
                className="pt-2"
              >
                <NavLink
                  to="/explorer"
                  onClick={closeMobile}
                  className="flex items-center justify-center gap-2 px-4 py-3.5 bg-[#E8702A] text-white font-medium rounded-xl"
                >
                  Explore Now
                </NavLink>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
