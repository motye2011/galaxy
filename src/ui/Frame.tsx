import { CornerOrnament } from './Ornaments'

export function Frame() {
  return (
    <div className="pointer-events-none absolute inset-0 z-20" aria-hidden="true">
      <CornerOrnament
        className="absolute left-1 top-1 text-silver/20 sm:left-3 sm:top-3"
        size={104}
      />
      <CornerOrnament
        className="absolute right-1 top-1 rotate-90 text-silver/20 sm:right-3 sm:top-3"
        size={104}
      />
      <CornerOrnament
        className="absolute bottom-1 left-1 -rotate-90 text-silver/20 sm:bottom-3 sm:left-3"
        size={104}
      />
      <CornerOrnament
        className="absolute bottom-1 right-1 rotate-180 text-silver/20 sm:bottom-3 sm:right-3"
        size={104}
      />
    </div>
  )
}
