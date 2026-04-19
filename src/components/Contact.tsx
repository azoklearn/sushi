import { motion } from 'framer-motion'

const BG_IMG = 'https://images.unsplash.com/photo-1617196034183-421b4040ed20?w=1920&q=80'

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative py-28 px-6 flex items-center justify-center overflow-hidden"
      style={{ minHeight: '520px' }}
    >
      <div className="absolute inset-0">
        <img
          src={BG_IMG}
          alt="Sushis"
          className="w-full h-full object-cover"
          loading="lazy"
        />
        <div
          className="absolute inset-0"
          style={{ background: 'rgba(13,13,13,0.88)' }}
        />
      </div>

      <div className="relative z-10 max-w-2xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h2
            className="text-4xl md:text-5xl mb-5 leading-tight"
            style={{ fontFamily: "'Shippori Mincho', serif", color: '#F5F5F0', fontWeight: 500 }}
          >
            Venez nous rendre visite
          </h2>
          <p
            className="text-sm mb-12 leading-relaxed"
            style={{ color: 'rgba(245,245,240,0.6)', fontFamily: "'DM Sans', sans-serif", fontWeight: 300 }}
          >
            Sur place, à emporter — nous vous accueillons tous les jours.
          </p>

          <div className="flex flex-col items-center gap-4 mb-12">
            {[
              { icon: '📍', text: '8 place de l\'Hôtel-de-Ville, Noailles 60430' },
              { icon: '📷', text: '@sushi_tori_noailles' },
              { icon: '🕐', text: '11h–14h / 18h–22h — 7j/7' },
            ].map(({ icon, text }) => (
              <div
                key={text}
                className="flex items-center gap-3"
              >
                <span className="text-base">{icon}</span>
                <span
                  className="text-sm"
                  style={{ color: 'rgba(245,245,240,0.7)', fontFamily: "'DM Sans', sans-serif" }}
                >
                  {text}
                </span>
              </div>
            ))}
          </div>

          <a
            href="https://instagram.com/sushi_tori_noailles"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-8 py-4 rounded-sm text-sm font-medium tracking-[0.1em] transition-all duration-200 hover:brightness-90 active:scale-95"
            style={{
              background: '#C8102E',
              color: '#F5F5F0',
              fontFamily: "'DM Sans', sans-serif",
            }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
            </svg>
            Nous retrouver sur Instagram
          </a>
        </motion.div>
      </div>
    </section>
  )
}
