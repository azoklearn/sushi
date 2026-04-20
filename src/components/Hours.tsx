import { motion } from 'framer-motion'

const MAGENTA = '#c0337a'
const WHITE = '#ffffff'
const SURFACE = '#2a2a2a'
const MAPS_URL = 'https://maps.google.com/?q=8+place+Hotel+de+Ville+Noailles+60430'

export default function Hours() {
  return (
    <section
      id="hours"
      className="py-28 px-6"
      style={{
        background: '#0d0d0d',
        borderTop: `1px solid rgba(192,51,122,0.2)`,
      }}
    >
      <div className="max-w-5xl mx-auto">
        {/* En-tête centré */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
          className="text-center mb-16"
        >
          <span
            className="text-[11px] uppercase tracking-[0.32em] mb-5 block"
            style={{ color: MAGENTA, fontFamily: "'Inter', sans-serif" }}
          >
            Informations pratiques
          </span>
          <h2
            className="text-4xl md:text-5xl font-bold mb-4"
            style={{ fontFamily: "'Playfair Display', serif", color: WHITE }}
          >
            Horaires & Infos
          </h2>
          <div className="w-16 h-0.5 mx-auto" style={{ background: MAGENTA }} />
        </motion.div>

        {/* Cards layout */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Horaires */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="rounded-sm overflow-hidden"
            style={{ background: SURFACE, border: `1px solid rgba(192,51,122,0.25)` }}
          >
            <div
              className="px-6 py-4"
              style={{ background: MAGENTA }}
            >
              <h3
                className="text-sm font-semibold tracking-[0.18em] uppercase"
                style={{ fontFamily: "'Inter', sans-serif", color: WHITE }}
              >
                Horaires d'ouverture
              </h3>
            </div>
            <div className="px-6 py-6 space-y-5">
              {[
                { period: 'Service du midi', hours: '11h00 – 14h00' },
                { period: 'Service du soir', hours: '18h00 – 22h00' },
              ].map(({ period, hours }) => (
                <div key={period} className="flex items-center justify-between">
                  <span
                    className="text-sm"
                    style={{ color: '#e8e8e8', fontFamily: "'Inter', sans-serif" }}
                  >
                    {period}
                  </span>
                  <span
                    className="text-sm font-semibold"
                    style={{ color: WHITE, fontFamily: "'Inter', sans-serif" }}
                  >
                    {hours}
                  </span>
                </div>
              ))}
              <div
                className="pt-4 flex items-center gap-3"
                style={{ borderTop: `1px solid rgba(192,51,122,0.2)` }}
              >
                {/* Indicateur "ouvert" */}
                <div
                  className="w-2 h-2 rounded-full animate-pulse"
                  style={{ background: MAGENTA, boxShadow: `0 0 8px ${MAGENTA}` }}
                />
                <span
                  className="text-xs font-semibold tracking-[0.18em] uppercase"
                  style={{ color: MAGENTA, fontFamily: "'Inter', sans-serif" }}
                >
                  Ouvert 7 jours sur 7
                </span>
              </div>
            </div>
          </motion.div>

          {/* Adresse */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, delay: 0.2 }}
            className="rounded-sm overflow-hidden flex flex-col"
            style={{ background: SURFACE, border: `1px solid rgba(192,51,122,0.25)` }}
          >
            <div
              className="px-6 py-4"
              style={{ background: MAGENTA }}
            >
              <h3
                className="text-sm font-semibold tracking-[0.18em] uppercase"
                style={{ fontFamily: "'Inter', sans-serif", color: WHITE }}
              >
                Nous trouver
              </h3>
            </div>
            <div className="px-6 py-6 flex flex-col items-center text-center flex-1 justify-between gap-6">
              <div className="flex flex-col items-center gap-3">
                {/* Icône pin */}
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke={MAGENTA} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <p
                  className="text-base font-medium"
                  style={{ color: WHITE, fontFamily: "'Inter', sans-serif" }}
                >
                  8 place de l'Hôtel-de-Ville
                </p>
                <p
                  className="text-sm"
                  style={{ color: '#e8e8e8', fontFamily: "'Inter', sans-serif" }}
                >
                  Noailles 60430
                </p>
              </div>
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full text-center text-sm font-semibold tracking-[0.1em] px-6 py-3 rounded-sm transition-all duration-200 hover:brightness-110 active:scale-95"
                style={{ background: MAGENTA, color: WHITE, fontFamily: "'Inter', sans-serif" }}
              >
                Ouvrir dans Google Maps →
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
