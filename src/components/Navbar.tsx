import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const MAGENTA = '#c0337a'
const WHITE = '#ffffff'

const links = [
  { label: 'CARTE', href: '#menu' },
  { label: 'À PROPOS', href: '#about' },
  { label: 'HORAIRES', href: '#hours' },
  { label: 'CONTACT', href: '#contact' },
]

function Logo() {
  return (
    <a href="#" className="flex items-center gap-3 group">
      <div
        className="w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all duration-300 group-hover:border-[#c0337a]"
        style={{ background: '#0d0d0d', borderColor: 'rgba(192,51,122,0.5)' }}
      >
        <span
          className="text-sm font-bold"
          style={{ fontFamily: "'Playfair Display', serif", color: MAGENTA }}
        >
          T
        </span>
      </div>
      <div className="flex flex-col">
        <span style={{ fontFamily: "'Playfair Display', serif", lineHeight: 1 }}>
          <span className="text-lg font-semibold" style={{ color: MAGENTA }}>Sushi</span>
          <span className="text-lg font-semibold" style={{ color: WHITE }}> Tori</span>
        </span>
        <span
          className="text-[9px] uppercase tracking-[0.22em] mt-0.5"
          style={{ color: 'rgba(255,255,255,0.4)', fontFamily: "'Inter', sans-serif" }}
        >
          Noailles
        </span>
      </div>
    </a>
  )
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
        style={{
          background: scrolled ? 'rgba(13,13,13,0.92)' : 'transparent',
          backdropFilter: scrolled ? 'blur(20px)' : 'none',
          borderBottom: scrolled ? `1px solid rgba(192,51,122,0.2)` : 'none',
        }}
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Logo />

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            {links.map(l => (
              <a
                key={l.label}
                href={l.href}
                className="text-[11px] font-medium tracking-[0.22em] transition-colors duration-200"
                style={{ fontFamily: "'Inter', sans-serif", color: 'rgba(255,255,255,0.6)' }}
                onMouseEnter={e => (e.currentTarget.style.color = MAGENTA)}
                onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.6)')}
              >
                {l.label}
              </a>
            ))}
          </div>

          {/* CTA */}
          <a
            href="https://instagram.com/sushi_tori_noailles"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.18em] px-5 py-2.5 rounded-full transition-all duration-200 hover:brightness-110 active:scale-95"
            style={{ fontFamily: "'Inter', sans-serif", background: MAGENTA, color: WHITE }}
          >
            Suivre
          </a>

          {/* Mobile burger */}
          <button
            className="md:hidden flex flex-col gap-1.5 p-2"
            onClick={() => setMenuOpen(v => !v)}
            aria-label="Menu"
          >
            {[0, 1, 2].map(i => (
              <span
                key={i}
                className="block w-6 h-0.5 transition-all duration-300 origin-center"
                style={{
                  background: WHITE,
                  transform:
                    i === 0 && menuOpen ? 'translateY(8px) rotate(45deg)'
                    : i === 2 && menuOpen ? 'translateY(-8px) rotate(-45deg)'
                    : 'none',
                  opacity: i === 1 && menuOpen ? 0 : 1,
                }}
              />
            ))}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 md:hidden flex flex-col items-center justify-center gap-10"
            style={{ background: 'rgba(13,13,13,0.98)' }}
          >
            {links.map((l, i) => (
              <motion.a
                key={l.label}
                href={l.href}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                className="text-3xl tracking-[0.12em]"
                style={{ fontFamily: "'Playfair Display', serif", color: WHITE }}
                onClick={() => setMenuOpen(false)}
              >
                {l.label}
              </motion.a>
            ))}
            <motion.a
              href="https://instagram.com/sushi_tori_noailles"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.36 }}
              className="mt-4 text-[11px] font-medium tracking-[0.22em] px-7 py-3 rounded-full"
              style={{ background: MAGENTA, color: WHITE, fontFamily: "'Inter', sans-serif" }}
            >
              @sushi_tori_noailles
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
