import { useEffect, useRef, useState } from 'react'

/* Curseur custom magenta — desktop uniquement */
export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null)
  const dotRef = useRef<HTMLDivElement>(null)
  const [hovered, setHovered] = useState(false)
  const pos = useRef({ x: -100, y: -100 })
  const current = useRef({ x: -100, y: -100 })
  const rafRef = useRef<number>(0)

  useEffect(() => {
    if (window.innerWidth < 768) return

    const move = (e: MouseEvent) => {
      pos.current = { x: e.clientX, y: e.clientY }
      // Dot suit exactement
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${e.clientX - 3}px, ${e.clientY - 3}px)`
      }
    }

    const onEnter = () => setHovered(true)
    const onLeave = () => setHovered(false)

    window.addEventListener('mousemove', move)

    const interactables = document.querySelectorAll('a, button, [data-cursor]')
    interactables.forEach(el => {
      el.addEventListener('mouseenter', onEnter)
      el.addEventListener('mouseleave', onLeave)
    })

    const loop = () => {
      current.current.x += (pos.current.x - current.current.x) * 0.1
      current.current.y += (pos.current.y - current.current.y) * 0.1
      if (cursorRef.current) {
        const scale = hovered ? 2.5 : 1
        cursorRef.current.style.transform = `translate(${current.current.x - 10}px, ${current.current.y - 10}px) scale(${scale})`
      }
      rafRef.current = requestAnimationFrame(loop)
    }
    rafRef.current = requestAnimationFrame(loop)

    return () => {
      window.removeEventListener('mousemove', move)
      interactables.forEach(el => {
        el.removeEventListener('mouseenter', onEnter)
        el.removeEventListener('mouseleave', onLeave)
      })
      cancelAnimationFrame(rafRef.current)
    }
  }, [hovered])

  return (
    <>
      {/* Cercle principal (lag) */}
      <div
        ref={cursorRef}
        className="fixed top-0 left-0 w-5 h-5 rounded-full pointer-events-none z-[9999] hidden md:block"
        style={{
          border: '1.5px solid #c0337a',
          transition: 'transform 0.12s ease, opacity 0.2s',
          willChange: 'transform',
          mixBlendMode: 'normal',
        }}
      />
      {/* Petit point centré (instantané) */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full pointer-events-none z-[9999] hidden md:block"
        style={{ background: '#c0337a', willChange: 'transform' }}
      />
    </>
  )
}
