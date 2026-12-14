import { motion } from 'framer-motion'
import { CONFIG } from '../config'

const ease = [0.22, 1, 0.36, 1] as const

export function Header() {
  return (
    <motion.header
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.8, delay: 0.4 }}
      className="pointer-events-none absolute inset-x-0 top-0 z-30 flex flex-col items-center px-5 pt-[max(1.4rem,env(safe-area-inset-top))] text-center sm:pt-7"
    >
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.6, delay: 0.9, ease }}
        className="flex items-center gap-3 text-silver/45"
      >
        <span className="h-px w-8 bg-gradient-to-r from-transparent to-silver/40 sm:w-14" />
        <span className="font-display text-[8px] uppercase tracking-[0.42em] sm:text-[9px]">
          Un universo oscuro para ti
        </span>
        <span className="h-px w-8 bg-gradient-to-l from-transparent to-silver/40 sm:w-14" />
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 10, filter: 'blur(8px)' }}
        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        transition={{ duration: 2.2, delay: 1.25, ease }}
        className="glow-red mt-4 max-w-[20ch] font-display text-[clamp(0.92rem,2.15vw,1.9rem)] font-medium leading-[1.75] tracking-[0.12em] text-moon/95 text-balance sm:max-w-[26ch] sm:leading-[1.7]"
      >
        {CONFIG.title}
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2, delay: 2.1 }}
        className="mt-3 max-w-[46ch] font-serif text-[clamp(0.72rem,1.05vw,0.98rem)] italic leading-relaxed text-silver/85 text-balance drop-shadow-[0_2px_14px_rgba(0,0,0,0.95)] sm:mt-4"
      >
        {CONFIG.subtitle}
      </motion.p>
    </motion.header>
  )
}
