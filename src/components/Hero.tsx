import { motion } from 'framer-motion'
import type { Transition } from 'framer-motion'

const HERO_IMG = 'https://images.unsplash.com/photo-1617196034183-421b4040ed20?w=1920&q=80'

const easing = [0.25, 0.1, 0.25, 1] as [number, number, number, number]

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 32 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.75, delay, ease: easing } as Transition,
})

const floatTransition: Transition = {
  duration: 3.5,
  repeat: Infinity,
  ease: 'easeInOut' as const,
}

const floatTransition2: Transition = {
  duration: 4,
  repeat: Infinity,
  ease: 'easeInOut' as const,
  delay: 0.8,
}

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative w-full h-screen min-h-[600px] flex items-center overflow-hidden"
    >
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={HERO_IMG}
          alt="Sushis Sushi Tori Noailles"
          className="w-full h-full object-cover"
          loading="eager"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(135deg, rgba(13,13,13,0.88) 0%, rgba(13,13,13,0.42) 60%, rgba(13,13,13,0.72) 100%)',
          }}
        />
      </div>

      {/* Seigaiha SVG pattern */}
      <div className="absolute inset-0 pointer-events-none" style={{ opacity: 0.03 }}>
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="seigaiha" x="0" y="0" width="60" height="45" patternUnits="userSpaceOnUse">
              <path
                d="M30 0 C13 0 0 13 0 30 L60 30 C60 13 47 0 30 0Z"
                fill="none"
                stroke="#C8102E"
                strokeWidth="0.8"
              />
              <path
                d="M0 30 C-17 30 -30 43 -30 60 L30 60 C30 43 17 30 0 30Z"
                fill="none"
                stroke="#C8102E"
                strokeWidth="0.8"
              />
              <path
                d="M60 30 C43 30 30 43 30 60 L90 60 C90 43 77 30 60 30Z"
                fill="none"
                stroke="#C8102E"
                strokeWidth="0.8"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#seigaiha)" />
        </svg>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full pt-24">
        <motion.div {...fadeUp(0.1)}>
          <span
            className="text-[11px] uppercase tracking-[0.4em] mb-6 block"
            style={{ color: '#C8102E', fontFamily: "'DM Sans', sans-serif" }}
          >
            Noailles · Marseille
          </span>
        </motion.div>

        <div className="overflow-hidden">
          <motion.h1
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.2, ease: easing }}
            className="leading-none mb-0"
            style={{ fontFamily: "'Shippori Mincho', serif", fontWeight: 500 }}
          >
            <span
              className="block"
              style={{ fontSize: 'clamp(48px, 9vw, 96px)', color: '#F5F5F0' }}
            >
              Sushi Tori
            </span>
            <span
              className="block"
              style={{ fontSize: 'clamp(48px, 9vw, 96px)', color: '#C8102E' }}
            >
              Noailles
            </span>
          </motion.h1>
        </div>

        <motion.div
          {...fadeUp(0.5)}
          className="w-20 h-0.5 my-7"
          style={{ background: '#C8102E' }}
        />

        <motion.p
          {...fadeUp(0.6)}
          className="text-lg italic mb-4 max-w-xl"
          style={{
            fontFamily: "'Shippori Mincho', serif",
            color: 'rgba(245,245,240,0.85)',
            fontWeight: 400,
          }}
        >
          "Une escale culinaire à Noailles pour découvrir notre vision du sushi."
        </motion.p>

        <motion.p
          {...fadeUp(0.7)}
          className="text-sm max-w-md mb-10 leading-relaxed"
          style={{ color: 'rgba(245,245,240,0.6)', fontFamily: "'DM Sans', sans-serif", fontWeight: 300 }}
        >
          Cuisine japonaise & thaïlandaise au cœur de Noailles. Rolls, makis, sashimis et plats thaï — faits avec passion, servis avec générosité.
        </motion.p>

        <motion.div {...fadeUp(0.85)} className="flex flex-wrap gap-4">
          <a
            href="#menu"
            className="px-7 py-3.5 rounded-sm text-sm font-medium tracking-[0.08em] transition-all duration-200 hover:brightness-90 active:scale-95"
            style={{
              background: '#C8102E',
              color: '#F5F5F0',
              fontFamily: "'DM Sans', sans-serif",
            }}
          >
            Voir le menu
          </a>
          <a
            href="#hours"
            className="px-7 py-3.5 rounded-sm text-sm font-medium tracking-[0.08em] transition-all duration-200 hover:bg-white/10"
            style={{
              border: '1px solid rgba(245,245,240,0.4)',
              color: '#F5F5F0',
              fontFamily: "'DM Sans', sans-serif",
            }}
          >
            Nous trouver →
          </a>
        </motion.div>
      </div>

      {/* Floating badges — desktop only */}
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={floatTransition}
        className="absolute top-1/3 right-8 hidden md:flex items-center gap-2 px-4 py-2.5 rounded-full z-10"
        style={{
          background: 'rgba(13,13,13,0.9)',
          border: '1px solid rgba(200,16,46,0.5)',
        }}
      >
        <span>🇯🇵</span>
        <span
          className="text-xs font-medium tracking-[0.08em]"
          style={{ fontFamily: "'DM Sans', sans-serif", color: '#F5F5F0' }}
        >
          Japonais
        </span>
      </motion.div>

      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={floatTransition2}
        className="absolute bottom-1/3 right-10 hidden md:flex items-center gap-2 px-4 py-2.5 rounded-full z-10"
        style={{
          background: 'rgba(13,13,13,0.9)',
          border: '1px solid rgba(200,16,46,0.5)',
        }}
      >
        <span>🇹🇭</span>
        <span
          className="text-xs font-medium tracking-[0.08em]"
          style={{ fontFamily: "'DM Sans', sans-serif", color: '#F5F5F0' }}
        >
          Thaïlandais
        </span>
      </motion.div>
    </section>
  )
}
