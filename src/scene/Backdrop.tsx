import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { buildDust, buildStarfield } from '../lib/heart'
import { Particles } from './Particles'

export function Starfield() {
  const mobile = useMemo(
    () => typeof window !== 'undefined' && window.innerWidth < 820,
    [],
  )
  const layer = useMemo(() => buildStarfield(mobile ? 2600 : 7000), [mobile])
  const group = useRef<THREE.Group>(null)

  useFrame((state) => {
    const g = group.current
    if (!g) return
    const t = state.clock.elapsedTime
    g.rotation.z = t * 0.0035
    g.rotation.y = Math.sin(t * 0.02) * 0.03
  })

  return (
    <group ref={group}>
      <Particles layer={layer} size={1} drift={0.015} renderOrder={-10} />
    </group>
  )
}

export function CosmicDust() {
  const mobile = useMemo(
    () => typeof window !== 'undefined' && window.innerWidth < 820,
    [],
  )
  const layer = useMemo(() => buildDust(mobile ? 260 : 700), [mobile])

  return <Particles layer={layer} size={1.4} drift={0.35} renderOrder={40} />
}
