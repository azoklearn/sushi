import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

/* Texte du ticker selon la charte */
const ITEMS = 'SUSHI TORI  •  NOAILLES  •  JAPONAIS  •  THAÏ  •  7J/7  •  '

export default function Marquee() {
  const containerRef = useRef<HTMLDivElement>(null)
  const tweenRef = useRef<gsap.core.Tween | null>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const totalWidth = container.scrollWidth / 2
    tweenRef.current = gsap.to(container, {
      x: -totalWidth,
      duration: 22,
      ease: 'none',
      repeat: -1,
      modifiers: {
        x: gsap.utils.unitize(x => parseFloat(x) % totalWidth),
      },
    })

    const pause = () => tweenRef.current?.pause()
    const play = () => tweenRef.current?.play()
    container.parentElement?.addEventListener('mouseenter', pause)
    container.parentElement?.addEventListener('mouseleave', play)

    return () => {
      tweenRef.current?.kill()
      container.parentElement?.removeEventListener('mouseenter', pause)
      container.parentElement?.removeEventListener('mouseleave', play)
    }
  }, [])

  const repeated = Array(6).fill(ITEMS).join('')

  return (
    /* Fond magenta #c0337a, texte blanc — signature visuelle */
    <div
      className="overflow-hidden py-4 relative"
      style={{ background: '#c0337a' }}
    >
      <div ref={containerRef} className="flex whitespace-nowrap will-change-transform">
        {[0, 1].map(idx => (
          <span
            key={idx}
            className="text-sm font-semibold tracking-[0.28em]"
            style={{
              fontFamily: "'Inter', sans-serif",
              color: '#ffffff',
              paddingRight: '2rem',
              opacity: 0.92,
            }}
          >
            {repeated}
          </span>
        ))}
      </div>
    </div>
  )
}
