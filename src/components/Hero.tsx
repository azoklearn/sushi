import { motion } from 'framer-motion'
import type { Transition } from 'framer-motion'

const HERO_IMG = 'https://images.unsplash.com/photo-1617196034183-421b4040ed20?w=1920&q=80'
const MAGENTA = '#c0337a'
const WHITE = '#ffffff'

const ease = [0.25, 0.1, 0.25, 1] as [number, number, number, number]

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 36 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease } as Transition,
})

const metrics = [
  { label: 'Midi', value: '11h–14h' },
  { label: 'Soir', value: '18h–22h' },
  { label: '7j/7', value: null },
  { label: 'Noailles', value: '60430' },
]

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative w-full min-h-screen flex flex-col justify-center overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src={HERO_IMG}
          alt="Sushis Sushi Tori Noailles"
          className="w-full h-full object-cover"
          loading="eager"
        />
        {/* Dark overlay gradient */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(135deg, rgba(13,13,13,0.92) 0%, rgba(13,13,13,0.55) 55%, rgba(13,13,13,0.78) 100%)',
          }}
        />
      </div>

      {/* Main content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full pt-28 pb-40">
        {/* Badge animé */}
        <motion.div {...fadeUp(0.1)} className="mb-8">
          <span
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-[11px] font-semibold tracking-[0.18em] uppercase"
            style={{
              background: MAGENTA,
              color: WHITE,
              fontFamily: "'Inter', sans-serif",
            }}
          >
            🍣 Japonais × 🇹🇭 Thaï — Ouvert 7j/7
          </span>
        </motion.div>

        {/* Titre massif */}
        <div className="overflow-hidden mb-4">
          <motion.h1
            initial={{ opacity: 0, y: 64 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.22, ease }}
            className="leading-[1.05] font-bold"
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 'clamp(44px, 8vw, 96px)',
              color: WHITE,
            }}
          >
            Une escale culinaire
            <br />à Noailles
          </motion.h1>
        </div>

        {/* Sous-titre italique serif */}
        <motion.p
          {...fadeUp(0.55)}
          className="italic mb-10"
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 'clamp(18px, 2.5vw, 26px)',
            color: 'rgba(255,255,255,0.72)',
            fontWeight: 400,
          }}
        >
          "Notre vision du sushi."
        </motion.p>

        {/* CTAs */}
        <motion.div {...fadeUp(0.72)} className="flex flex-wrap gap-4">
          <a
            href="#menu"
            className="px-8 py-4 rounded-sm text-sm font-semibold tracking-[0.1em] transition-all duration-200 hover:brightness-110 active:scale-95"
            style={{ background: MAGENTA, color: WHITE, fontFamily: "'Inter', sans-serif" }}
          >
            Voir la carte
          </a>
          <a
            href="#hours"
            className="px-8 py-4 rounded-sm text-sm font-semibold tracking-[0.1em] transition-all duration-200 hover:bg-white/10"
            style={{
              border: `1px solid rgba(255,255,255,0.45)`,
              color: WHITE,
              fontFamily: "'Inter', sans-serif",
            }}
          >
            Nous trouver →
          </a>
        </motion.div>
      </div>

      {/* Metrics bar — bottom */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 1.0, ease }}
        className="absolute bottom-0 left-0 right-0 z-10"
        style={{
          background: 'rgba(13,13,13,0.85)',
          backdropFilter: 'blur(12px)',
          borderTop: `1px solid rgba(192,51,122,0.25)`,
        }}
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-wrap items-center justify-center md:justify-start gap-x-8 gap-y-2">
          {metrics.map((m, i) => (
            <span
              key={i}
              className="flex items-center gap-2 text-xs font-medium tracking-[0.14em]"
              style={{ fontFamily: "'Inter', sans-serif", color: 'rgba(255,255,255,0.7)' }}
            >
              {m.value ? (
                <>
                  <span style={{ color: 'rgba(255,255,255,0.4)' }}>{m.label} :</span>
                  <span style={{ color: WHITE }}>{m.value}</span>
                </>
              ) : (
                <span
                  className="font-semibold tracking-[0.18em]"
                  style={{ color: MAGENTA }}
                >
                  {m.label}
                </span>
              )}
              {i < metrics.length - 1 && (
                <span style={{ color: 'rgba(192,51,122,0.4)', marginLeft: '8px' }}>|</span>
              )}
            </span>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
