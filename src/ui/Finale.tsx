import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { CONFIG } from '../config'
import { insideHeart } from '../lib/heart'
import { useUniverse } from '../state/UniverseContext'

type Particle = {
  u0x: number
  u0y: number
  hx: number
  hy: number
  delay: number
  dur: number
  size: number
  sprite: number
  phase: number
  arc: number
}

const PALETTE = ['#8B1029', '#8B1029', '#5B0D24', '#B4173A', '#E8DCE5', '#A8A0AA']

function makeSprite(color: string): HTMLCanvasElement {
  const c = document.createElement('canvas')
  c.width = 64
  c.height = 64
  const ctx = c.getContext('2d')!
  const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32)
  g.addColorStop(0, '#ffffff')
  g.addColorStop(0.18, color)
  g.addColorStop(0.55, color)
  g.addColorStop(1, 'rgba(0,0,0,0)')
  ctx.fillStyle = g
  ctx.beginPath()
  ctx.arc(32, 32, 32, 0, Math.PI * 2)
  ctx.fill()
  return c
}

function FinaleCanvas() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const dpr = Math.min(2, window.devicePixelRatio || 1)
    const sprites = PALETTE.map(makeSprite)

    let width = canvas.clientWidth
    let height = canvas.clientHeight
    let raf = 0
    const started = performance.now()

    const resize = () => {
      width = canvas.clientWidth
      height = canvas.clientHeight
      canvas.width = Math.max(1, Math.floor(width * dpr))
      canvas.height = Math.max(1, Math.floor(height * dpr))
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()

    const count = width < 700 ? 2100 : 3800
    const particles: Particle[] = []

    for (let i = 0; i < count; i++) {
      let hx = 0
      let hy = 0
      let guard = 0
      do {
        hx = (Math.random() * 2 - 1) * 1.1
        hy = Math.random() * 2.32 - 1.06
        guard++
      } while (!insideHeart(hx, hy) && guard < 60)

      particles.push({
        u0x: Math.random(),
        u0y: Math.random(),
        hx,
        hy,
        delay: Math.random() * 1.1,
        dur: 1.5 + Math.random() * 1.1,
        size: 0.8 + Math.random() * 1.7,
        sprite: Math.floor(Math.random() * PALETTE.length),
        phase: Math.random() * Math.PI * 2,
        arc: (Math.random() - 0.5) * 90,
      })
    }

    const draw = () => {
      const now = performance.now()
      const elapsed = (now - started) / 1000
      const scale = Math.min(width * 0.4, height * 0.46) / 2.3
      const cx = width / 2
      const cy = height * 0.34
      const breath = 1 + Math.sin(elapsed * 1.15) * 0.016

      ctx.clearRect(0, 0, width, height)

      // resplandor detrás del corazón
      const glowR = Math.min(width, height) * 0.46
      const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, glowR)
      glow.addColorStop(0, 'rgba(139,16,41,0.38)')
      glow.addColorStop(0.45, 'rgba(69,10,28,0.18)')
      glow.addColorStop(1, 'rgba(3,2,5,0)')
      ctx.globalCompositeOperation = 'source-over'
      ctx.globalAlpha = 1
      ctx.fillStyle = glow
      ctx.fillRect(0, 0, width, height)

      ctx.globalCompositeOperation = 'lighter'

      for (const p of particles) {
        const prog = Math.min(1, Math.max(0, (elapsed - p.delay) / p.dur))
        if (prog <= 0) continue
        const e = 1 - Math.pow(1 - prog, 3)
        const x0 = p.u0x * width
        const y0 = p.u0y * height
        const tx = cx + p.hx * scale * breath
        const ty = cy - p.hy * scale * breath
        const arc = Math.sin(Math.PI * e) * p.arc

        const x = x0 + (tx - x0) * e + arc
        const y = y0 + (ty - y0) * e + arc * 0.35

        const twinkle = 0.6 + 0.4 * Math.sin(elapsed * 1.8 + p.phase * 6)
        const alpha = Math.min(1, prog * 2.2) * twinkle * 0.85
        const size = p.size * (0.55 + 0.45 * e)

        ctx.globalAlpha = alpha
        ctx.drawImage(sprites[p.sprite], x - size, y - size, size * 2, size * 2)
      }

      ctx.globalAlpha = 1
      ctx.globalCompositeOperation = 'source-over'
      raf = requestAnimationFrame(draw)
    }

    raf = requestAnimationFrame(draw)

    const onResize = () => {
      resize()
    }
    window.addEventListener('resize', onResize)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  return <canvas ref={ref} className="absolute inset-0 h-full w-full" aria-hidden="true" />
}

export function Finale() {
  const { restart } = useUniverse()

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-[55] overflow-hidden bg-[#030205]"
    >
      <FinaleCanvas />

      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_25%,rgba(3,2,5,0.85)_100%)]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[48%] bg-gradient-to-t from-[#030205] via-[#030205]/85 to-transparent" />

      <div className="relative z-10 flex h-full flex-col items-center justify-end px-6 pb-[max(1.8rem,env(safe-area-inset-bottom))] text-center">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 2, delay: 2.6, ease: [0.22, 1, 0.36, 1] }}
          className="flex w-full max-w-3xl flex-col items-center"
        >
          <span className="font-display text-[8px] uppercase tracking-[0.42em] text-silver/40 sm:text-[9px]">
            ✦ todas las estrellas descubiertas ✦
          </span>

          <h2 className="glow-red mt-4 max-w-[30ch] font-display text-[clamp(0.85rem,1.9vw,1.5rem)] font-medium leading-[1.8] tracking-[0.1em] text-moon/95 text-balance">
            {CONFIG.finaleTitle}
          </h2>

          <p className="mt-4 max-w-[42ch] font-serif text-[clamp(0.8rem,1.3vw,1.05rem)] italic leading-relaxed text-silver/70 text-balance">
            {CONFIG.finaleSubtitle}
          </p>

          <button
            type="button"
            onClick={restart}
            className="group pointer-events-auto mt-7 flex items-center gap-3 border border-burgundy/70 bg-black/50 px-7 py-3 font-display text-[9px] uppercase tracking-[0.3em] text-moon/80 backdrop-blur-sm transition-all duration-500 hover:border-blood hover:text-moon hover:shadow-[0_0_44px_-10px_rgba(139,16,41,0.95)] sm:text-[10px]"
          >
            <span className="text-blood/90 transition-transform duration-700 group-hover:-rotate-180">
              ✦
            </span>
            {CONFIG.restartLabel}
          </button>
        </motion.div>
      </div>
    </motion.div>
  )
}
