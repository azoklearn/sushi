import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

const ITEMS = 'SUSHI  •  MAKI  •  SASHIMI  •  PAD THAÏ  •  GYOZA  •  RAMEN  •  WONTON  •  ROLLS  •  '

export default function Marquee() {
  const containerRef = useRef<HTMLDivElement>(null)
  const tweenRef = useRef<gsap.core.Tween | null>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const totalWidth = container.scrollWidth / 2
    tweenRef.current = gsap.to(container, {
      x: -totalWidth,
      duration: 28,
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

  const repeated = Array(4).fill(ITEMS).join('')

  return (
    <div
      className="overflow-hidden py-5 relative"
      style={{
        borderTop: '1px solid rgba(200,16,46,0.25)',
        borderBottom: '1px solid rgba(200,16,46,0.25)',
        background: '#0D0D0D',
      }}
    >
      <div ref={containerRef} className="flex whitespace-nowrap will-change-transform">
        <span
          className="text-2xl italic"
          style={{ fontFamily: "'Shippori Mincho', serif", color: '#C8102E', paddingRight: '2rem' }}
        >
          {repeated}
        </span>
        <span
          className="text-2xl italic"
          style={{ fontFamily: "'Shippori Mincho', serif", color: '#C8102E', paddingRight: '2rem' }}
        >
          {repeated}
        </span>
      </div>
    </div>
  )
}
