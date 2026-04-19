import { motion } from 'framer-motion'

const MAPS_URL = 'https://maps.google.com/?q=8+place+Hotel+de+Ville+Noailles+60430'

export default function Hours() {
  return (
    <section
      id="hours"
      className="py-24 px-6"
      style={{
        background: '#0D0D0D',
        borderTop: '1px solid rgba(200,16,46,0.25)',
      }}
    >
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16">
        {/* Horaires */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
        >
          <span
            className="text-[11px] uppercase tracking-[0.3em] mb-5 block"
            style={{ color: '#C8102E', fontFamily: "'DM Sans', sans-serif" }}
          >
            Quand nous rendre visite
          </span>
          <h2
            className="text-4xl md:text-5xl mb-10"
            style={{ fontFamily: "'Shippori Mincho', serif", color: '#F5F5F0', fontWeight: 500 }}
          >
            Horaires
          </h2>

          <div
            className="rounded-sm overflow-hidden"
            style={{ border: '1px solid rgba(200,16,46,0.2)', background: '#161616' }}
          >
            <div className="px-6 py-5" style={{ borderBottom: '1px solid rgba(200,16,46,0.15)' }}>
              <div className="flex justify-between items-center">
                <span
                  className="text-sm"
                  style={{ color: 'rgba(245,245,240,0.7)', fontFamily: "'DM Sans', sans-serif" }}
                >
                  Lundi – Dimanche
                </span>
                <div className="text-right">
                  <div
                    className="text-sm font-medium"
                    style={{ color: '#F5F5F0', fontFamily: "'DM Sans', sans-serif" }}
                  >
                    11h00 – 14h00
                  </div>
                  <div
                    className="text-sm font-medium"
                    style={{ color: '#F5F5F0', fontFamily: "'DM Sans', sans-serif" }}
                  >
                    18h00 – 22h00
                  </div>
                </div>
              </div>
            </div>

            <div className="px-6 py-4 flex items-center gap-3">
              <div
                className="w-2 h-2 rounded-full"
                style={{ background: '#C8102E', boxShadow: '0 0 6px rgba(200,16,46,0.7)' }}
              />
              <span
                className="text-xs font-medium tracking-[0.12em]"
                style={{ color: '#C8102E', fontFamily: "'DM Sans', sans-serif" }}
              >
                OUVERT 7J/7
              </span>
            </div>
          </div>
        </motion.div>

        {/* Adresse + carte */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, delay: 0.15 }}
        >
          <span
            className="text-[11px] uppercase tracking-[0.3em] mb-5 block"
            style={{ color: '#C8102E', fontFamily: "'DM Sans', sans-serif" }}
          >
            Où nous trouver
          </span>
          <h2
            className="text-4xl md:text-5xl mb-6"
            style={{ fontFamily: "'Shippori Mincho', serif", color: '#F5F5F0', fontWeight: 500 }}
          >
            Adresse
          </h2>

          <p
            className="text-sm mb-6"
            style={{ color: 'rgba(245,245,240,0.6)', fontFamily: "'DM Sans', sans-serif" }}
          >
            8 place de l'Hôtel-de-Ville, Noailles 60430
          </p>

          <div
            className="rounded-sm overflow-hidden flex flex-col items-center justify-center py-16 gap-4"
            style={{
              border: '1px solid rgba(200,16,46,0.35)',
              background: '#161616',
              minHeight: '220px',
            }}
          >
            <svg
              width="36"
              height="36"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#C8102E"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <p
              className="text-sm text-center px-6"
              style={{ color: 'rgba(245,245,240,0.6)', fontFamily: "'DM Sans', sans-serif" }}
            >
              8 place de l'Hôtel-de-Ville<br />Noailles 60430
            </p>
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-medium tracking-[0.12em] px-5 py-2.5 rounded-sm transition-all duration-200 hover:brightness-90"
              style={{
                background: '#C8102E',
                color: '#F5F5F0',
                fontFamily: "'DM Sans', sans-serif",
              }}
            >
              Ouvrir dans Google Maps →
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
