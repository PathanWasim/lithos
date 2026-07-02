import { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { LenisProvider } from '@/contexts/LenisContext'
import { SearchProvider } from '@/contexts/SearchContext'
import { Navigation } from '@/components/layout/Navigation'
import { Footer } from '@/components/layout/Footer'
import { SearchOverlay } from '@/components/search/SearchOverlay'

// Lazy load all pages for code splitting
const Home = lazy(() => import('@/pages/Home'))
const Explorer = lazy(() => import('@/pages/Explorer'))
const Collections = lazy(() => import('@/pages/Collections'))
const Timeline = lazy(() => import('@/pages/Timeline'))
const Learn = lazy(() => import('@/pages/Learn'))
const About = lazy(() => import('@/pages/About'))

function PageLoader() {
  return (
    <div className="min-h-screen bg-[#050505] flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="w-8 h-8 rounded-full border-2 border-white/10 border-t-[#E8702A] animate-spin" />
        <p className="text-white/25 text-sm">Loading…</p>
      </div>
    </div>
  )
}

function NotFound() {
  return (
    <div className="min-h-screen bg-[#050505] flex flex-col items-center justify-center gap-6">
      <p className="text-[#E8702A] text-7xl font-light">404</p>
      <h1 className="text-white text-2xl font-light">Page not found</h1>
      <p className="text-white/40 text-sm max-w-sm text-center">
        This rock formation doesn't seem to exist in our archive.
      </p>
      <a
        href="/"
        className="mt-4 px-6 py-3 bg-[#E8702A]/15 border border-[#E8702A]/30 text-[#E8702A] text-sm rounded-2xl hover:bg-[#E8702A]/25 transition-colors"
      >
        Return Home
      </a>
    </div>
  )
}

function AnimatedRoutes() {
  const location = useLocation()

  return (
    <AnimatePresence mode="wait" initial={false}>
      <Routes location={location} key={location.pathname}>
        <Route
          path="/"
          element={
            <Suspense fallback={<PageLoader />}>
              <Home />
            </Suspense>
          }
        />
        <Route
          path="/explorer"
          element={
            <Suspense fallback={<PageLoader />}>
              <Explorer />
            </Suspense>
          }
        />
        <Route
          path="/collections"
          element={
            <Suspense fallback={<PageLoader />}>
              <Collections />
            </Suspense>
          }
        />
        <Route
          path="/timeline"
          element={
            <Suspense fallback={<PageLoader />}>
              <Timeline />
            </Suspense>
          }
        />
        <Route
          path="/learn"
          element={
            <Suspense fallback={<PageLoader />}>
              <Learn />
            </Suspense>
          }
        />
        <Route
          path="/about"
          element={
            <Suspense fallback={<PageLoader />}>
              <About />
            </Suspense>
          }
        />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </AnimatePresence>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <LenisProvider>
        <SearchProvider>
          <div className="min-h-screen bg-[#050505] text-white">
            <Navigation />
            <AnimatedRoutes />
            <Footer />
            <SearchOverlay />
          </div>
        </SearchProvider>
      </LenisProvider>
    </BrowserRouter>
  )
}
