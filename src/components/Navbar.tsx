import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const links = [
  { label: 'MENU', href: '#menu' },
  { label: 'À PROPOS', href: '#about' },
  { label: 'HORAIRES', href: '#hours' },
  { label: 'CONTACT', href: '#contact' },
]

function Logo() {
  return (
    <a href="#" className="flex items-center gap-3 group">
      <div
        className="w-10 h-10 rounded-full flex flex-col items-center justify-center border"
        style={{ background: '#0D0D0D', borderColor: 'rgba(200,16,46,0.4)' }}
      >
        <span
          className="leading-none text-[10px] font-semibold"
          style={{ fontFamily: "'Shippori Mincho', serif", color: '#C8102E' }}
        >
          鳥
        </span>
      </div>
      <div className="flex flex-col">
        <span
          className="leading-none text-lg"
          style={{ fontFamily: "'Shippori Mincho', serif" }}
        >
          <span style={{ color: '#C8102E' }}>Sushi</span>
          <span style={{ color: '#F5F5F0' }}> Tori</span>
        </span>
        <span
          className="text-[9px] uppercase tracking-[0.2em] mt-0.5"
          style={{ color: 'rgba(245,245,240,0.45)', fontFamily: "'DM Sans', sans-serif" }}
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
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          background: scrolled ? 'rgba(13,13,13,0.85)' : 'transparent',
          backdropFilter: scrolled ? 'blur(16px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(200,16,46,0.15)' : 'none',
        }}
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Logo />

          <div className="hidden md:flex items-center gap-8">
            {links.map(l => (
              <a
                key={l.label}
                href={l.href}
                className="text-[11px] font-medium tracking-[0.2em] transition-colors duration-200 hover:text-[#C8102E]"
                style={{ fontFamily: "'DM Sans', sans-serif", color: 'rgba(245,245,240,0.7)' }}
              >
                {l.label}
              </a>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-4">
            <a
              href="https://instagram.com/sushi_tori_noailles"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[11px] font-medium tracking-[0.15em] px-5 py-2.5 rounded-full transition-all duration-200 hover:brightness-90 active:scale-95"
              style={{
                fontFamily: "'DM Sans', sans-serif",
                background: '#C8102E',
                color: '#F5F5F0',
              }}
            >
              Réserver
            </a>
          </div>

          <button
            className="md:hidden flex flex-col gap-1.5 p-2"
            onClick={() => setMenuOpen(v => !v)}
            aria-label="Menu"
          >
            <span
              className="block w-6 h-0.5 transition-all duration-300"
              style={{
                background: '#F5F5F0',
                transform: menuOpen ? 'translateY(8px) rotate(45deg)' : 'none',
              }}
            />
            <span
              className="block w-6 h-0.5 transition-all duration-300"
              style={{
                background: '#F5F5F0',
                opacity: menuOpen ? 0 : 1,
              }}
            />
            <span
              className="block w-6 h-0.5 transition-all duration-300"
              style={{
                background: '#F5F5F0',
                transform: menuOpen ? 'translateY(-8px) rotate(-45deg)' : 'none',
              }}
            />
          </button>
        </div>
      </nav>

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
                className="text-3xl tracking-[0.15em]"
                style={{ fontFamily: "'Shippori Mincho', serif", color: '#F5F5F0' }}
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
              className="mt-4 text-[11px] font-medium tracking-[0.2em] px-7 py-3 rounded-full"
              style={{ background: '#C8102E', color: '#F5F5F0', fontFamily: "'DM Sans', sans-serif" }}
            >
              Réserver
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
