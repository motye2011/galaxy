export type BurstDetail = { x: number; y: number }

export function burstAt(x: number, y: number) {
  window.dispatchEvent(
    new CustomEvent<BurstDetail>('universo:burst', { detail: { x, y } }),
  )
}

export function onBurst(cb: (detail: BurstDetail) => void) {
  const handler = (e: Event) => cb((e as CustomEvent<BurstDetail>).detail)
  window.addEventListener('universo:burst', handler)
  return () => window.removeEventListener('universo:burst', handler)
}
