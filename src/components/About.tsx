import { motion } from 'framer-motion'

const ABOUT_IMG = 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1200&q=80'

const pills = ['7j/7', 'Midi & Soir', 'Sur place & À emporter']

export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden"
      style={{ borderTop: '1px solid rgba(200,16,46,0.25)' }}
    >
      <div className="flex flex-col md:flex-row min-h-[520px]">
        {/* Image */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative md:w-[60%] h-64 md:h-auto overflow-hidden"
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
              background:
                'linear-gradient(to right, transparent 60%, #0D0D0D 100%)',
            }}
          />
        </motion.div>

        {/* Text */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="md:w-[40%] flex flex-col justify-center px-8 md:px-14 py-14"
          style={{ background: '#0D0D0D' }}
        >
          <span
            className="text-[11px] uppercase tracking-[0.3em] mb-5 block"
            style={{ color: '#C8102E', fontFamily: "'DM Sans', sans-serif" }}
          >
            Notre Histoire
          </span>

          <h2
            className="text-3xl md:text-4xl mb-6 leading-tight"
            style={{ fontFamily: "'Shippori Mincho', serif", color: '#F5F5F0', fontWeight: 500 }}
          >
            L'Asie au cœur<br />de Marseille
          </h2>

          <p
            className="text-sm leading-relaxed mb-10"
            style={{
              color: 'rgba(245,245,240,0.6)',
              fontFamily: "'DM Sans', sans-serif",
              fontWeight: 300,
              lineHeight: '1.8',
            }}
          >
            Au carrefour du quartier le plus vivant de Marseille, Sushi Tori Noailles vous invite à un voyage culinaire entre le Japon et la Thaïlande. Chaque plat est préparé avec des produits frais, dans le respect des traditions asiatiques.
          </p>

          <div className="flex flex-wrap gap-3">
            {pills.map(p => (
              <span
                key={p}
                className="px-4 py-2 rounded-sm text-xs font-medium tracking-[0.1em]"
                style={{
                  border: '1px solid rgba(200,16,46,0.4)',
                  color: '#F5F5F0',
                  fontFamily: "'DM Sans', sans-serif",
                  background: 'rgba(200,16,46,0.08)',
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
