const MAGENTA = '#c0337a'
const WHITE = '#ffffff'

export default function Footer() {
  return (
    <footer
      className="py-16 px-6 text-center"
      style={{
        background: '#0d0d0d',
        borderTop: `1px solid rgba(192,51,122,0.25)`,
      }}
    >
      <div className="max-w-7xl mx-auto flex flex-col items-center gap-5">
        {/* Logo centré */}
        <div className="flex items-center gap-3 mb-2">
          <div
            className="w-11 h-11 rounded-full flex items-center justify-center border-2"
            style={{ background: '#0d0d0d', borderColor: 'rgba(192,51,122,0.5)' }}
          >
            <span
              className="text-sm font-bold"
              style={{ fontFamily: "'Playfair Display', serif", color: MAGENTA }}
            >
              T
            </span>
          </div>
          <div className="flex flex-col items-start">
            <span style={{ fontFamily: "'Playfair Display', serif", lineHeight: 1 }}>
              <span className="text-xl font-semibold" style={{ color: MAGENTA }}>Sushi</span>
              <span className="text-xl font-semibold" style={{ color: WHITE }}> Tori</span>
            </span>
            <span
              className="text-[9px] uppercase tracking-[0.22em] mt-0.5"
              style={{ color: 'rgba(255,255,255,0.35)', fontFamily: "'Inter', sans-serif" }}
            >
              Noailles
            </span>
          </div>
        </div>

        {/* Phrase signature */}
        <p
          className="text-lg italic"
          style={{ fontFamily: "'Playfair Display', serif", color: 'rgba(255,255,255,0.55)' }}
        >
          On vous attend. 🍣
        </p>

        {/* Séparateur */}
        <div className="w-12 h-px my-1" style={{ background: 'rgba(192,51,122,0.4)' }} />

        {/* Infos pratiques */}
        <p
          className="text-xs tracking-[0.12em]"
          style={{ color: 'rgba(255,255,255,0.4)', fontFamily: "'Inter', sans-serif" }}
        >
          Cuisine Japonaise & Thaïlandaise — Noailles
        </p>
        <p
          className="text-xs"
          style={{ color: 'rgba(255,255,255,0.35)', fontFamily: "'Inter', sans-serif" }}
        >
          8 place de l'Hôtel-de-Ville, Noailles 60430
        </p>
        <p
          className="text-xs"
          style={{ color: 'rgba(255,255,255,0.35)', fontFamily: "'Inter', sans-serif" }}
        >
          Ouvert 7j/7 · 11h–14h / 18h–22h
        </p>

        {/* Instagram */}
        <a
          href="https://instagram.com/sushi_tori_noailles"
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs tracking-[0.12em] transition-colors duration-200"
          style={{ color: 'rgba(255,255,255,0.4)', fontFamily: "'Inter', sans-serif" }}
          onMouseEnter={e => (e.currentTarget.style.color = MAGENTA)}
          onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.4)')}
        >
          @sushi_tori_noailles
        </a>

        <p
          className="text-[10px] mt-2"
          style={{ color: 'rgba(255,255,255,0.18)', fontFamily: "'Inter', sans-serif" }}
        >
          © 2025 Sushi Tori Noailles
        </p>
      </div>
    </footer>
  )
}
