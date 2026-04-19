export default function Footer() {
  return (
    <footer
      className="py-16 px-6 text-center"
      style={{
        background: '#0D0D0D',
        borderTop: '1px solid rgba(200,16,46,0.25)',
      }}
    >
      <div className="max-w-7xl mx-auto flex flex-col items-center gap-5">
        {/* Logo */}
        <div className="flex items-center gap-3 mb-2">
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center border"
            style={{ background: '#0D0D0D', borderColor: 'rgba(200,16,46,0.4)' }}
          >
            <span
              className="text-[10px] font-semibold"
              style={{ fontFamily: "'Shippori Mincho', serif", color: '#C8102E' }}
            >
              鳥
            </span>
          </div>
          <div className="flex flex-col items-start">
            <span
              className="text-lg leading-none"
              style={{ fontFamily: "'Shippori Mincho', serif" }}
            >
              <span style={{ color: '#C8102E' }}>Sushi</span>
              <span style={{ color: '#F5F5F0' }}> Tori</span>
            </span>
            <span
              className="text-[9px] uppercase tracking-[0.2em]"
              style={{ color: 'rgba(245,245,240,0.35)', fontFamily: "'DM Sans', sans-serif" }}
            >
              Noailles
            </span>
          </div>
        </div>

        <p
          className="text-xs tracking-[0.12em]"
          style={{ color: 'rgba(245,245,240,0.4)', fontFamily: "'DM Sans', sans-serif" }}
        >
          Cuisine Japonaise & Thaïlandaise — Noailles
        </p>
        <p
          className="text-xs"
          style={{ color: 'rgba(245,245,240,0.35)', fontFamily: "'DM Sans', sans-serif" }}
        >
          8 place de l'Hôtel-de-Ville, Noailles 60430
        </p>
        <p
          className="text-xs"
          style={{ color: 'rgba(245,245,240,0.35)', fontFamily: "'DM Sans', sans-serif" }}
        >
          Ouvert 7j/7 · 11h–14h / 18h–22h
        </p>

        <div
          className="w-12 h-px my-1"
          style={{ background: 'rgba(200,16,46,0.35)' }}
        />

        <div className="flex items-center gap-6">
          <a
            href="https://instagram.com/sushi_tori_noailles"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs tracking-[0.1em] transition-colors duration-200 hover:text-[#C8102E]"
            style={{ color: 'rgba(245,245,240,0.4)', fontFamily: "'DM Sans', sans-serif" }}
          >
            @sushi_tori_noailles
          </a>
        </div>

        <p
          className="text-[10px] mt-2"
          style={{ color: 'rgba(245,245,240,0.2)', fontFamily: "'DM Sans', sans-serif" }}
        >
          © 2025 Sushi Tori Noailles
        </p>
      </div>
    </footer>
  )
}
