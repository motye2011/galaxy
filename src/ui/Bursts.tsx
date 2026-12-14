import { useEffect, useState } from 'react'
import { onBurst } from '../lib/bus'

type Spark = { sx: number; sy: number; size: number; delay: number }
type Burst = { id: number; x: number; y: number; sparks: Spark[] }

let seed = 1

export function Bursts() {
  const [bursts, setBursts] = useState<Burst[]>([])

  useEffect(() => {
    const off = onBurst(({ x, y }) => {
      const id = seed++
      const sparks: Spark[] = Array.from({ length: 18 }, () => {
        const angle = Math.random() * Math.PI * 2
        const dist = 26 + Math.random() * 110
        return {
          sx: Math.cos(angle) * dist,
          sy: Math.sin(angle) * dist - 12,
          size: 2 + Math.random() * 4,
          delay: Math.random() * 70,
        }
      })
      setBursts((prev) => [...prev, { id, x, y, sparks }])
      window.setTimeout(() => {
        setBursts((prev) => prev.filter((b) => b.id !== id))
      }, 1200)
    })
    return off
  }, [])

  return (
    <div className="pointer-events-none fixed inset-0 z-[45]" aria-hidden="true">
      {bursts.map((b) => (
        <div key={b.id} className="absolute" style={{ left: b.x, top: b.y }}>
          {[0, 1, 2].map((i) => (
            <span
              key={`h${i}`}
              className="burst-heart select-none"
              style={{ left: (i - 1) * 15, animationDelay: `${i * 130}ms` }}
              aria-hidden="true"
            >
              ♥
            </span>
          ))}
          {b.sparks.map((s, i) => (
            <span
              key={i}
              className="spark"
              style={{
                width: s.size,
                height: s.size,
                ['--sx' as string]: `${s.sx}px`,
                ['--sy' as string]: `${s.sy}px`,
                animationDelay: `${s.delay}ms`,
              }}
            />
          ))}
        </div>
      ))}
    </div>
  )
}
