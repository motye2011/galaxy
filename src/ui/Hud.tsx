import { motion } from 'framer-motion'
import { CONFIG } from '../config'
import { useUniverse } from '../state/UniverseContext'

const ease = [0.22, 1, 0.36, 1] as const

export function Hud() {
  const { discovered, total, randomStar, finale } = useUniverse()
  const progress = Math.min(1, discovered.length / total)

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.8, delay: 2.4, ease }}
      className="pointer-events-none absolute inset-x-0 bottom-0 z-30 flex flex-col items-center gap-4 px-5 pb-[max(1.1rem,env(safe-area-inset-bottom))] sm:gap-5 sm:pb-7"
    >
      <p className="max-w-[38ch] text-center font-serif text-[11.5px] italic leading-relaxed text-silver/70 drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)] sm:max-w-none sm:text-[13px]">
        <span className="text-blood/80">✨</span> {CONFIG.hint}
      </p>

      <div className="pointer-events-auto flex w-full max-w-[26rem] flex-col items-center gap-4 sm:w-auto sm:max-w-none sm:flex-row sm:gap-9">
        <div className="flex flex-col items-center gap-2">
          <span className="font-display text-[8px] uppercase tracking-[0.32em] text-silver/60 sm:text-[9px]">
            {CONFIG.counterLabel}
          </span>
          <div className="flex items-baseline gap-2 font-display text-moon/90">
            <span className="text-[17px] tabular-nums tracking-[0.18em]">
              {String(discovered.length).padStart(2, '0')}
            </span>
            <span className="text-[10px] tracking-[0.2em] text-silver/40">
              / {total}
            </span>
          </div>
          <div className="h-px w-40 overflow-hidden bg-white/[0.08]">
            <motion.div
              className="h-px bg-gradient-to-r from-blood via-blood to-moon/70"
              animate={{ width: `${progress * 100}%` }}
              transition={{ duration: 0.9, ease }}
            />
          </div>
        </div>

        <button
          type="button"
          onClick={randomStar}
          disabled={finale}
          className="group relative flex items-center gap-3 border border-burgundy/60 bg-black/40 px-5 py-3 font-display text-[9px] uppercase tracking-[0.26em] text-moon/75 backdrop-blur-sm transition-all duration-500 hover:border-blood/80 hover:bg-black/60 hover:text-moon hover:shadow-[0_0_40px_-10px_rgba(139,16,41,0.9)] disabled:opacity-40 sm:px-6 sm:text-[10px]"
        >
          <span className="text-blood/90 transition-transform duration-700 group-hover:rotate-180">
            ✦
          </span>
          <span className="whitespace-nowrap">{CONFIG.randomLabel}</span>
        </button>
      </div>
    </motion.div>
  )
}
