import { motion } from 'framer-motion'

const MAGENTA = '#c0337a'
const WHITE = '#ffffff'
const SURFACE = '#2a2a2a'

interface Category {
  emoji: string
  title: string
  subtitle: string
  items: string[]
  img: string
}

const CATEGORIES: Category[] = [
  {
    emoji: '🍱',
    title: 'Japonais',
    subtitle: 'Rolls • Makis • Sashimis',
    items: ['California Roll', 'Dragon Roll', 'Sashimi Saumon', 'Chirashi Bowl', 'Gyoza maison', 'Miso Ramen'],
    img: 'https://images.unsplash.com/photo-1562802378-063ec186a863?w=800&q=80',
  },
  {
    emoji: '🍜',
    title: 'Thaï',
    subtitle: 'Currys • Soupes • Wok',
    items: ['Pad Thaï Crevettes', 'Green Curry Poulet', 'Tom Yum', 'Som Tam', 'Riz sauté Thaï', 'Mango Sticky Rice'],
    img: 'https://images.unsplash.com/photo-1559314809-0d155014e29e?w=800&q=80',
  },
  {
    emoji: '🌟',
    title: 'Signatures maison',
    subtitle: 'Créations exclusives',
    items: ['Tori Special Roll', 'Fusion Wonton', 'Tartare Thaï-Japonais', 'Bowl Signature', 'Plateau Découverte', 'Dessert Fusion'],
    img: 'https://images.unsplash.com/photo-1611143669185-af224c5e3252?w=800&q=80',
  },
]

function CategoryCard({ cat, index }: { cat: Category; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.12, ease: [0.25, 0.1, 0.25, 1] }}
      className="group relative overflow-hidden rounded-sm flex flex-col"
      style={{
        background: SURFACE,
        border: `1px solid rgba(192,51,122,0.2)`,
        cursor: 'default',
      }}
    >
      {/* Image avec overlay */}
      <div className="relative overflow-hidden h-52">
        <img
          src={cat.img}
          alt={cat.title}
          className="w-full h-full object-cover transition-transform duration-600 group-hover:scale-105"
          loading="lazy"
        />
        <div
          className="absolute inset-0 transition-opacity duration-300"
          style={{
            background: 'linear-gradient(to top, rgba(13,13,13,0.85) 0%, rgba(13,13,13,0.2) 100%)',
          }}
        />
        {/* Glow magenta au hover */}
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-400"
          style={{
            boxShadow: `inset 0 0 0 2px rgba(192,51,122,0.7)`,
            background: 'rgba(192,51,122,0.06)',
          }}
        />
        {/* Badge emoji */}
        <div className="absolute top-4 left-4">
          <span
            className="text-3xl"
            style={{ filter: 'drop-shadow(0 2px 8px rgba(0,0,0,0.6))' }}
          >
            {cat.emoji}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-1">
        <h3
          className="text-2xl font-semibold mb-1 group-hover:text-[#c0337a] transition-colors duration-300"
          style={{ fontFamily: "'Playfair Display', serif", color: WHITE }}
        >
          {cat.title}
        </h3>
        <p
          className="text-xs tracking-[0.18em] uppercase mb-5"
          style={{ fontFamily: "'Inter', sans-serif", color: MAGENTA }}
        >
          {cat.subtitle}
        </p>

        {/* Séparateur magenta */}
        <div
          className="w-8 h-px mb-5 group-hover:w-16 transition-all duration-400"
          style={{ background: MAGENTA }}
        />

        {/* Liste des plats */}
        <ul className="space-y-2 flex-1">
          {cat.items.map(item => (
            <li
              key={item}
              className="flex items-center gap-2 text-sm"
              style={{ fontFamily: "'Inter', sans-serif", color: 'rgba(255,255,255,0.6)' }}
            >
              <span style={{ color: 'rgba(192,51,122,0.6)', fontSize: '10px' }}>▸</span>
              {item}
            </li>
          ))}
        </ul>
      </div>

      {/* Bottom glow on hover — élévation visuelle */}
      <div
        className="absolute bottom-0 left-0 right-0 h-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background: MAGENTA }}
      />
    </motion.div>
  )
}

export default function Menu() {
  return (
    <section
      id="menu"
      className="py-28 px-6"
      style={{ background: '#0d0d0d' }}
    >
      <div className="max-w-7xl mx-auto">
        {/* En-tête section */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
          className="mb-16"
        >
          <span
            className="text-[11px] uppercase tracking-[0.32em] mb-5 block"
            style={{ color: MAGENTA, fontFamily: "'Inter', sans-serif" }}
          >
            Nos Spécialités
          </span>
          <h2
            className="text-4xl md:text-5xl mb-3 font-bold"
            style={{ fontFamily: "'Playfair Display', serif", color: WHITE }}
          >
            Notre carte
          </h2>
          {/* Underline magenta */}
          <div className="w-16 h-0.5 mt-4" style={{ background: MAGENTA }} />
          <p
            className="text-sm mt-5"
            style={{ color: '#e8e8e8', fontFamily: "'Inter', sans-serif", fontWeight: 300 }}
          >
            Fraîcheur garantie chaque jour — sur place ou à emporter
          </p>
        </motion.div>

        {/* Grid 3 cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {CATEGORIES.map((cat, i) => (
            <CategoryCard key={cat.title} cat={cat} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
