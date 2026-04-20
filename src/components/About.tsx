import { motion } from 'framer-motion'

const MAGENTA = '#c0337a'
const WHITE = '#ffffff'
const ABOUT_IMG = 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1200&q=80'

const pills = ['7j/7', 'Midi & Soir', 'Sur place & À emporter', 'Fait maison']

export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden"
      style={{ borderTop: `1px solid rgba(192,51,122,0.2)` }}
    >
      <div className="flex flex-col md:flex-row min-h-[540px]">
        {/* Image */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.85 }}
          className="relative md:w-[58%] h-64 md:h-auto overflow-hidden"
        >
          <img
            src={ABOUT_IMG}
            alt="Intérieur Sushi Tori Noailles"
            className="w-full h-full object-cover"
            loading="lazy"
          />
          <div
            className="absolute inset-0"
            style={{
              background: 'linear-gradient(to right, transparent 50%, #0d0d0d 100%)',
            }}
          />
        </motion.div>

        {/* Texte */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.85, delay: 0.12 }}
          className="md:w-[42%] flex flex-col justify-center px-8 md:px-14 py-14"
          style={{ background: '#0d0d0d' }}
        >
          <span
            className="text-[11px] uppercase tracking-[0.32em] mb-5 block"
            style={{ color: MAGENTA, fontFamily: "'Inter', sans-serif" }}
          >
            Notre Histoire
          </span>

          <h2
            className="text-3xl md:text-4xl mb-2 font-bold leading-tight"
            style={{ fontFamily: "'Playfair Display', serif", color: WHITE }}
          >
            La fusion Japon × Thaïlande
          </h2>
          <h3
            className="text-xl md:text-2xl mb-6 italic"
            style={{ fontFamily: "'Playfair Display', serif", color: 'rgba(255,255,255,0.5)' }}
          >
            au cœur de Noailles
          </h3>

          {/* Séparateur magenta */}
          <div className="w-12 h-0.5 mb-6" style={{ background: MAGENTA }} />

          <p
            className="text-sm leading-[1.85] mb-10"
            style={{
              color: '#e8e8e8',
              fontFamily: "'Inter', sans-serif",
              fontWeight: 300,
            }}
          >
            Au carrefour du quartier le plus vivant de Noailles, Sushi Tori vous invite à un voyage culinaire entre le Japon et la Thaïlande. Deux cultures, une seule passion : cuisiner avec des produits frais, dans le respect des traditions asiatiques. Chaque plat raconte une histoire, chaque bouchée est un souvenir.
          </p>

          <div className="flex flex-wrap gap-3">
            {pills.map(p => (
              <span
                key={p}
                className="px-4 py-1.5 rounded-full text-xs font-medium tracking-[0.1em]"
                style={{
                  border: `1px solid rgba(192,51,122,0.45)`,
                  color: WHITE,
                  fontFamily: "'Inter', sans-serif",
                  background: 'rgba(192,51,122,0.1)',
                }}
              >
                {p}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
