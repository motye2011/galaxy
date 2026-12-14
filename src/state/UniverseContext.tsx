import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import type { Object3D } from 'three'
import { CONFIG } from '../config'
import { LOVE_PHRASES, TOTAL_STARS, type LovePhrase } from '../data/phrases'
import { buildStarSpots, type StarSpot } from '../lib/heart'

export type UniverseStar = {
  phrase: LovePhrase
  spot: StarSpot
}

type HoverInfo = { id: number; x: number; y: number } | null

type UniverseContextValue = {
  stars: UniverseStar[]
  total: number
  discovered: number[]
  selected: UniverseStar | null
  hovered: HoverInfo
  finale: boolean
  starRefs: React.MutableRefObject<Record<number, Object3D | null>>
  selectStar: (id: number) => void
  closeCard: () => void
  randomStar: () => void
  setHovered: (info: HoverInfo) => void
  restart: () => void
}

const UniverseContext = createContext<UniverseContextValue | null>(null)

function loadDiscovered(): number[] {
  try {
    const raw = sessionStorage.getItem(CONFIG.storageKey)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed.filter((n): n is number => typeof n === 'number' && n >= 0 && n < TOTAL_STARS)
  } catch {
    return []
  }
}

export function UniverseProvider({ children }: { children: ReactNode }) {
  const stars = useMemo<UniverseStar[]>(() => {
    const spots = buildStarSpots(TOTAL_STARS)
    return LOVE_PHRASES.map((phrase, i) => ({ phrase, spot: spots[i] }))
  }, [])

  const [discovered, setDiscovered] = useState<number[]>(loadDiscovered)
  const [selectedId, setSelectedId] = useState<number | null>(null)
  const [hovered, setHovered] = useState<HoverInfo>(null)
  const [finale, setFinale] = useState(false)
  const starRefs = useRef<Record<number, Object3D | null>>({})

  useEffect(() => {
    try {
      sessionStorage.setItem(CONFIG.storageKey, JSON.stringify(discovered))
    } catch {
      /* modo privado: seguimos en memoria */
    }
  }, [discovered])

  const selectStar = useCallback((id: number) => {
    setSelectedId(id)
    setHovered(null)
    setDiscovered((prev) => (prev.includes(id) ? prev : [...prev, id]))
  }, [])

  const closeCard = useCallback(() => {
    setSelectedId(null)
    if (discovered.length >= TOTAL_STARS) setFinale(true)
  }, [discovered.length])

  const randomStar = useCallback(() => {
    const pool = stars.filter((s) => !discovered.includes(s.phrase.id))
    const list = pool.length > 0 ? pool : stars
    const pick = list[Math.floor(Math.random() * list.length)]
    setSelectedId(pick.phrase.id)
    setDiscovered((prev) =>
      prev.includes(pick.phrase.id) ? prev : [...prev, pick.phrase.id],
    )
  }, [discovered, stars])

  const restart = useCallback(() => {
    setDiscovered([])
    setSelectedId(null)
    setFinale(false)
    setHovered(null)
    try {
      sessionStorage.removeItem(CONFIG.storageKey)
    } catch {
      /* noop */
    }
  }, [])

  const selected = useMemo(
    () => (selectedId === null ? null : stars[selectedId] ?? null),
    [selectedId, stars],
  )

  const value = useMemo<UniverseContextValue>(
    () => ({
      stars,
      total: TOTAL_STARS,
      discovered,
      selected,
      hovered,
      finale,
      starRefs,
      selectStar,
      closeCard,
      randomStar,
      setHovered,
      restart,
    }),
    [stars, discovered, selected, hovered, finale, selectStar, closeCard, randomStar, restart],
  )

  return <UniverseContext.Provider value={value}>{children}</UniverseContext.Provider>
}

export function useUniverse() {
  const ctx = useContext(UniverseContext)
  if (!ctx) throw new Error('useUniverse debe usarse dentro de UniverseProvider')
  return ctx
}
