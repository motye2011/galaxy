import { useMemo } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { useUniverse } from '../state/UniverseContext'

export function CameraRig() {
  const { camera } = useThree()
  const { selected, starRefs } = useUniverse()

  const look = useMemo(() => new THREE.Vector3(0, -0.05, 0), [])
  const targetPos = useMemo(() => new THREE.Vector3(0, 0, 8), [])
  const targetLook = useMemo(() => new THREE.Vector3(0, -0.05, 0), [])
  const starWorld = useMemo(() => new THREE.Vector3(), [])

  useFrame((state, delta) => {
    const dt = Math.min(0.05, delta)
    const k = 1 - Math.exp(-2.6 * dt)

    const px = state.pointer.x
    const py = state.pointer.y

    targetPos.set(px * 0.7, py * 0.5, 8)
    targetLook.set(px * 0.22, -0.05 + py * 0.15, 0)

    if (selected) {
      const obj = starRefs.current[selected.phrase.id]
      if (obj) {
        obj.getWorldPosition(starWorld)
        targetPos.x += starWorld.x * 0.16
        targetPos.y += starWorld.y * 0.12
        targetPos.z -= 1.2
        targetLook.x += starWorld.x * 0.3
        targetLook.y += starWorld.y * 0.24
      }
    }

    camera.position.lerp(targetPos, k)
    look.lerp(targetLook, k)
    camera.lookAt(look)
  })

  return null
}
