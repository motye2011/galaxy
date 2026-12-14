import { useMemo } from 'react'

type Petal = {
  left: number
  size: number
  duration: number
  delay: number
  drift: number
  opacity: number
  rotate: number
}

export function Petals() {
  const petals = useMemo<Petal[]>(() => {
    const count = typeof window !== 'undefined' && window.innerWidth < 820 ? 9 : 16
    const rnd = (() => {
      let s = 2024
      return () => {
        s = (s * 1664525 + 1013904223) % 4294967296
        return s / 4294967296
      }
    })()

    return Array.from({ length: count }, () => ({
      left: rnd() * 100,
      size: 9 + rnd() * 15,
      duration: 17 + rnd() * 22,
      delay: -rnd() * 34,
      drift: (rnd() - 0.5) * 18,
      opacity: 0.22 + rnd() * 0.4,
      rotate: rnd() * 360,
    }))
  }, [])

  return (
    <div className="pointer-events-none absolute inset-0 z-20 overflow-hidden" aria-hidden="true">
      {petals.map((p, i) => (
        <span
          key={i}
          className="petal"
          style={{
            left: `${p.left}%`,
            width: `${p.size}px`,
            height: `${p.size * 1.25}px`,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
            ['--drift' as string]: `${p.drift}vw`,
            ['--petal-opacity' as string]: `${p.opacity}`,
            transform: `rotate(${p.rotate}deg)`,
          }}
        />
      ))}
    </div>
  )
}
