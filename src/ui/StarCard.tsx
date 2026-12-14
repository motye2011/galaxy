import { useEffect, useMemo, useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useUniverse } from '../state/UniverseContext'
import { CornerOrnament, Divider, RoseSigil } from './Ornaments'

const ease = [0.22, 1, 0.36, 1] as const

export function StarCard() {
  const { selected, closeCard, discovered, total } = useUniverse()
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!selected) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeCard()
    }
    window.addEventListener('keydown', onKey)
    const timer = window.setTimeout(() => closeRef.current?.focus(), 500)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.clearTimeout(timer)
    }
  }, [selected, closeCard])

  const text = selected?.phrase.text ?? ''
  const isLatin = useMemo(
    () => /^[\p{Script=Latin}\p{Script=Common}]+$/u.test(text),
    [text],
  )

  const sizeClass = !isLatin
    ? 'text-[clamp(1.45rem,5vw,2.35rem)] leading-[1.5]'
    : text.length > 14
      ? 'text-[clamp(1.1rem,3.6vw,1.85rem)] leading-[1.5]'
      : 'text-[clamp(1.75rem,6vw,2.8rem)] leading-[1.35]'

  return (
    <AnimatePresence>
      {selected ? (
        <motion.div
          key="star-card"
          className="fixed inset-0 z-50 flex items-center justify-center px-4 py-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.55, ease }}
        >
          <motion.div
            className="absolute inset-0 bg-black/78 backdrop-blur-[10px]"
            onClick={closeCard}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`Te amo en ${selected.phrase.language}`}
            initial={{ opacity: 0, scale: 0.94, y: 26, filter: 'blur(10px)' }}
            animate={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, scale: 0.96, y: 16, filter: 'blur(8px)' }}
            transition={{ duration: 0.85, ease }}
            onClick={(e) => e.stopPropagation()}
            className="glass-dark relative w-[min(92vw,35rem)] overflow-hidden border border-burgundy/70 px-6 py-9 shadow-[0_0_110px_-25px_rgba(139,16,41,0.95)] sm:px-11 sm:py-12"
          >
            {/* filigrana interior */}
            <div className="pointer-events-none absolute inset-[7px] border border-silver/10" />
            <CornerOrnament
              className="pointer-events-none absolute -left-1 -top-1 text-silver/25"
              size={74}
            />
            <CornerOrnament
              className="pointer-events-none absolute -right-1 -top-1 rotate-90 text-silver/25"
              size={74}
            />
            <CornerOrnament
              className="pointer-events-none absolute -bottom-1 -left-1 -rotate-90 text-silver/25"
              size={74}
            />
            <CornerOrnament
              className="pointer-events-none absolute -bottom-1 -right-1 rotate-180 text-silver/25"
              size={74}
            />

            {/* corazones que ascienden */}
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className="card-heart pointer-events-none select-none font-serif text-sm"
                style={{
                  left: `${22 + i * 27}%`,
                  bottom: '12%',
                  animationDelay: `${i * 1.7}s`,
                }}
                aria-hidden="true"
              >
                ♥
              </span>
            ))}

            <div className="relative flex flex-col items-center text-center">
              <RoseSigil className="h-9 w-9 text-blood/80" />

              <div
                dir={selected.phrase.rtl ? 'rtl' : 'ltr'}
                className={`script-fallback mt-5 font-serif font-normal text-moon glow-silver text-balance ${sizeClass}`}
                style={{ letterSpacing: isLatin ? '0.07em' : '0.01em' }}
              >
                {selected.phrase.text}
              </div>

              {selected.phrase.roman ? (
                <p className="mt-3 font-serif text-[12px] italic tracking-wide text-silver/45">
                  {selected.phrase.roman}
                </p>
              ) : null}

              <Divider className="mt-6 h-4 w-full max-w-[15rem] text-silver/35" />

              <p className="mt-4 font-display text-[10px] uppercase tracking-[0.38em] text-[#b4173a] sm:text-[11px]">
                {selected.phrase.flag} {selected.phrase.language}
              </p>

              <p className="mt-5 max-w-[34ch] font-serif text-[13px] italic leading-relaxed text-silver/65 sm:text-[14px]">
                “{selected.phrase.line}”
              </p>

              <button
                ref={closeRef}
                type="button"
                onClick={closeCard}
                className="group mt-8 border border-burgundy/60 bg-black/40 px-6 py-2.5 font-display text-[9px] uppercase tracking-[0.3em] text-moon/70 transition-all duration-500 hover:border-blood/80 hover:text-moon hover:shadow-[0_0_30px_-8px_rgba(139,16,41,0.9)]"
              >
                Volver a la galaxia
                <span className="ml-2 inline-block text-blood/80 transition-transform duration-500 group-hover:translate-x-1">
                  →
                </span>
              </button>

              <p className="mt-5 font-display text-[8px] uppercase tracking-[0.3em] text-silver/25">
                estrella {String(selected.phrase.id + 1).padStart(2, '0')} · {discovered.length} de {total}
              </p>
            </div>

            <button
              type="button"
              onClick={closeCard}
              aria-label="Cerrar"
              className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center text-silver/35 transition-colors duration-300 hover:text-moon/80"
            >
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor">
                <path d="M5 5 L19 19 M19 5 L5 19" strokeWidth="1.2" />
              </svg>
            </button>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
