import { AnimatePresence } from 'framer-motion'
import { Universe } from './scene/Universe'
import { UniverseProvider, useUniverse } from './state/UniverseContext'
import { Bursts } from './ui/Bursts'
import { Finale } from './ui/Finale'
import { Frame } from './ui/Frame'
import { Header } from './ui/Header'
import { Hud } from './ui/Hud'
import { Petals } from './ui/Petals'
import { StarCard } from './ui/StarCard'
import { StarTooltip } from './ui/Tooltip'

function Experience() {
  const { finale } = useUniverse()

  return (
    <main className="grain relative h-full w-full overflow-hidden bg-void">
      <Universe />

      {/* atmósfera cinematográfica */}
      <div className="pointer-events-none absolute inset-0 z-10 bg-[radial-gradient(ellipse_at_50%_45%,transparent_30%,rgba(3,2,5,0.62)_100%)]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[42vh] bg-gradient-to-b from-black/95 via-black/45 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[30vh] bg-gradient-to-t from-black/90 via-black/35 to-transparent" />

      <Petals />
      <Frame />
      <Header />
      <Hud />
      <StarTooltip />
      <Bursts />
      <StarCard />

      <AnimatePresence>{finale ? <Finale /> : null}</AnimatePresence>
    </main>
  )
}

export default function App() {
  return (
    <UniverseProvider>
      <Experience />
    </UniverseProvider>
  )
}
