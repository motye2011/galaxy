import { AnimatePresence, motion } from 'framer-motion'
import { useUniverse } from '../state/UniverseContext'

export function StarTooltip() {
  const { hovered, stars } = useUniverse()
  const star = hovered ? stars.find((s) => s.phrase.id === hovered.id) : null

  return (
    <AnimatePresence>
      {hovered && star ? (
        <motion.div
          key={star.phrase.id}
          initial={{ opacity: 0, y: 6, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 4, scale: 0.98 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none fixed z-40 -translate-x-1/2 -translate-y-[150%] whitespace-nowrap border border-silver/20 bg-black/75 px-3 py-1.5 backdrop-blur-md"
          style={{ left: hovered.x, top: hovered.y }}
        >
          <span className="font-display text-[8px] uppercase tracking-[0.3em] text-moon/80">
            {star.phrase.flag} {star.phrase.language}
          </span>
          <span className="ml-2 font-serif text-[11px] italic text-silver/60">
            descúbrela
          </span>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
