import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface Dish {
  name: string
  desc: string
  price: string
  img: string
  num: string
}

const JAPONAIS: Dish[] = [
  {
    num: '01',
    name: 'California Roll',
    desc: 'Avocat, surimi, concombre',
    price: '12€',
    img: 'https://images.unsplash.com/photo-1562802378-063ec186a863?w=600&q=80',
  },
  {
    num: '02',
    name: 'Dragon Roll',
    desc: 'Crevette tempura, mangue, avocat',
    price: '15€',
    img: 'https://images.unsplash.com/photo-1617196034099-2cce5f3cee3d?w=600&q=80',
  },
  {
    num: '03',
    name: 'Sashimi Saumon',
    desc: '6 tranches de saumon frais',
    price: '14€',
    img: 'https://images.unsplash.com/photo-1534482421-64566f976cfa?w=600&q=80',
  },
  {
    num: '04',
    name: 'Gyoza maison',
    desc: '6 pièces, sauce ponzu',
    price: '10€',
    img: 'https://images.unsplash.com/photo-1496116218417-1a781b1c416c?w=600&q=80',
  },
  {
    num: '05',
    name: 'Chirashi Bowl',
    desc: 'Riz, saumon, thon, avocat',
    price: '16€',
    img: 'https://images.unsplash.com/photo-1611143669185-af224c5e3252?w=600&q=80',
  },
  {
    num: '06',
    name: 'Miso Ramen',
    desc: 'Bouillon, chashu, œuf mollet',
    price: '14€',
    img: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=600&q=80',
  },
]

const THAI: Dish[] = [
  {
    num: '01',
    name: 'Pad Thaï Crevettes',
    desc: 'Nouilles, cacahuètes, citron',
    price: '13€',
    img: 'https://images.unsplash.com/photo-1559314809-0d155014e29e?w=600&q=80',
  },
  {
    num: '02',
    name: 'Green Curry Poulet',
    desc: 'Lait de coco, aubergines',
    price: '14€',
    img: 'https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=600&q=80',
  },
  {
    num: '03',
    name: 'Som Tam',
    desc: 'Salade de papaye verte épicée',
    price: '11€',
    img: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=600&q=80',
  },
  {
    num: '04',
    name: 'Tom Yum Soupe',
    desc: 'Bouillon épicé, crevettes',
    price: '12€',
    img: 'https://images.unsplash.com/photo-1547592180-85f173990554?w=600&q=80',
  },
  {
    num: '05',
    name: 'Riz Sauté Thaï',
    desc: 'Légumes, œuf, sauce huître',
    price: '12€',
    img: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600&q=80',
  },
  {
    num: '06',
    name: 'Mango Sticky Rice',
    desc: 'Riz gluant, mangue, coco',
    price: '8€',
    img: 'https://images.unsplash.com/photo-1621236378699-8597faf6a176?w=600&q=80',
  },
]

function DishCard({ dish, index }: { dish: Dish; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.07, ease: [0.25, 0.1, 0.25, 1] }}
      className="group relative overflow-hidden rounded-sm"
      style={{
        background: '#161616',
        border: '1px solid rgba(200,16,46,0.18)',
      }}
    >
      {/* BG number */}
      <div
        className="absolute bottom-2 right-3 text-8xl leading-none pointer-events-none select-none z-0"
        style={{
          fontFamily: "'Shippori Mincho', serif",
          color: '#F5F5F0',
          opacity: 0.04,
        }}
      >
        {dish.num}
      </div>

      {/* Image */}
      <div className="relative overflow-hidden h-44">
        <img
          src={dish.img}
          alt={dish.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(to top, rgba(22,22,22,0.7) 0%, transparent 50%)' }}
        />
        {/* Red glow on hover */}
        <div
          className="absolute inset-0 transition-opacity duration-300 opacity-0 group-hover:opacity-100"
          style={{ boxShadow: 'inset 0 0 0 1px rgba(200,16,46,0.6)' }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 p-4">
        <div className="flex items-start justify-between gap-2 mb-1">
          <h3
            className="text-base font-medium leading-snug"
            style={{ fontFamily: "'Shippori Mincho', serif", color: '#F5F5F0' }}
          >
            {dish.name}
          </h3>
          <span
            className="text-sm font-semibold shrink-0"
            style={{ color: '#C8102E', fontFamily: "'DM Sans', sans-serif" }}
          >
            {dish.price}
          </span>
        </div>
        <p
          className="text-xs leading-relaxed"
          style={{ color: 'rgba(245,245,240,0.5)', fontFamily: "'DM Sans', sans-serif", fontWeight: 300 }}
        >
          {dish.desc}
        </p>
      </div>
    </motion.div>
  )
}

export default function Menu() {
  const [tab, setTab] = useState<'jp' | 'th'>('jp')

  return (
    <section
      id="menu"
      className="py-24 px-6"
      style={{ background: '#0D0D0D' }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <span
            className="text-[11px] uppercase tracking-[0.3em] mb-4 block"
            style={{ color: '#C8102E', fontFamily: "'DM Sans', sans-serif" }}
          >
            Nos Spécialités
          </span>
          <h2
            className="text-4xl md:text-5xl mb-3"
            style={{ fontFamily: "'Shippori Mincho', serif", color: '#F5F5F0', fontWeight: 500 }}
          >
            Japonais & Thaï
          </h2>
          <p
            className="text-sm"
            style={{ color: 'rgba(245,245,240,0.5)', fontFamily: "'DM Sans', sans-serif", fontWeight: 300 }}
          >
            Fraîcheur garantie chaque jour
          </p>
        </motion.div>

        {/* Tab toggle */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="inline-flex mb-12 relative"
          style={{
            background: '#161616',
            border: '1px solid rgba(200,16,46,0.25)',
            borderRadius: '4px',
          }}
        >
          {(['jp', 'th'] as const).map(t => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className="relative px-8 py-3 text-xs font-medium tracking-[0.18em] transition-colors duration-200 z-10"
              style={{
                fontFamily: "'DM Sans', sans-serif",
                color: tab === t ? '#F5F5F0' : 'rgba(245,245,240,0.4)',
              }}
            >
              {t === 'jp' ? '🇯🇵 JAPONAIS' : '🇹🇭 THAÏ'}
              {tab === t && (
                <motion.div
                  layoutId="tab-bg"
                  className="absolute inset-0 z-[-1] rounded-sm"
                  style={{ background: '#C8102E' }}
                  transition={{ type: 'spring', duration: 0.35 }}
                />
              )}
            </button>
          ))}
        </motion.div>

        {/* Cards grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            initial={{ opacity: 0, x: tab === 'jp' ? -20 : 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: tab === 'jp' ? 20 : -20 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {(tab === 'jp' ? JAPONAIS : THAI).map((dish, i) => (
              <DishCard key={dish.name} dish={dish} index={i} />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
