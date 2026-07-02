import { useState, type FormEvent } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle2, ArrowRight } from 'lucide-react'
import { useInView } from '@/hooks/useInView'

export function Newsletter() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const { ref, inView } = useInView({ threshold: 0.2 })

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (!email) return
    setLoading(true)
    // Simulate async submission
    await new Promise((r) => setTimeout(r, 1200))
    setLoading(false)
    setSubmitted(true)
  }

  return (
    <section className="py-24 bg-[#050505]" aria-labelledby="newsletter-heading">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          ref={ref as React.RefObject<HTMLDivElement>}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.25, 0.4, 0.25, 1] }}
          className="relative rounded-3xl overflow-hidden"
        >
          {/* Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#171717] to-[#111]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_60%_50%,rgba(232,112,42,0.12),transparent_60%)]" />
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/6 to-transparent" />

          <div className="relative px-8 py-16 md:px-16">
            <div className="max-w-2xl mx-auto text-center">
              <span className="text-[#E8702A] text-xs font-semibold uppercase tracking-[0.2em] block mb-4">
                Stay Informed
              </span>
              <h2
                id="newsletter-heading"
                className="text-3xl md:text-4xl font-light text-white tracking-tight mb-4"
              >
                Geological Discoveries,{' '}
                <em className="font-serif not-italic text-[#E8702A]">Monthly</em>
              </h2>
              <p className="text-white/50 text-base leading-relaxed mb-10">
                New specimen discoveries, research breakthroughs, and deep-time
                storytelling — delivered to your inbox.
              </p>

              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center gap-3"
                  >
                    <div className="w-14 h-14 rounded-full bg-green-500/15 border border-green-500/30 flex items-center justify-center">
                      <CheckCircle2 className="w-7 h-7 text-green-400" />
                    </div>
                    <p className="text-white/70">
                      You're subscribed. Welcome to LITHOS.
                    </p>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    className="flex flex-col sm:flex-row gap-3"
                    aria-label="Newsletter signup"
                  >
                    <label htmlFor="newsletter-email" className="sr-only">
                      Email address
                    </label>
                    <input
                      id="newsletter-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="your@email.com"
                      className="flex-1 px-4 py-3.5 bg-white/6 border border-white/10 rounded-2xl text-white placeholder-white/25 text-sm outline-none focus:border-[#E8702A]/50 focus:bg-white/8 transition-all"
                    />
                    <button
                      type="submit"
                      disabled={loading}
                      className="flex items-center justify-center gap-2 px-6 py-3.5 bg-[#E8702A] hover:bg-[#f07d35] text-white text-sm font-medium rounded-2xl transition-colors shadow-[0_0_24px_rgba(232,112,42,0.3)] disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      {loading ? (
                        <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      ) : (
                        <>
                          Subscribe
                          <ArrowRight className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>

              {!submitted && (
                <p className="text-white/25 text-xs mt-4">
                  No spam. Unsubscribe at any time. Read by 12,000+ geologists.
                </p>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
