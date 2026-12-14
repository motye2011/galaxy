import { useEffect, useMemo, useRef } from 'react'
import { useFrame, type ThreeEvent } from '@react-three/fiber'
import * as THREE from 'three'
import { hexToRgb } from '../lib/heart'
import { burstAt } from '../lib/bus'
import { useUniverse, type UniverseStar } from '../state/UniverseContext'

const VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

const FRAG = /* glsl */ `
  uniform vec3 uColor;
  uniform float uTime;
  uniform float uPhase;
  uniform float uHover;
  uniform float uVisited;

  varying vec2 vUv;

  void main() {
    vec2 p = (vUv - 0.5) * 2.0;
    float d = length(p);
    if (d > 1.0) discard;

    float core = smoothstep(0.28, 0.0, d);
    float halo = pow(max(0.0, 1.0 - d), 1.9);
    float ring = uVisited * smoothstep(0.075, 0.0, abs(d - 0.62));
    float spikeX = exp(-abs(p.y) * 17.0) * pow(max(0.0, 1.0 - abs(p.x)), 2.2);
    float spikeY = exp(-abs(p.x) * 17.0) * pow(max(0.0, 1.0 - abs(p.y)), 2.2);
    float spike = (spikeX + spikeY) * 0.5;
    float twinkle = 0.75 + 0.25 * sin(uTime * 1.6 + uPhase * 33.0);

    vec3 col = uColor * (halo * 0.55 + ring * 0.55)
             + vec3(1.0, 0.97, 0.99) * core
             + mix(uColor, vec3(1.0), 0.72) * spike;

    float a = (halo * (0.5 + uHover * 0.55) + core * 1.15 + spike * 0.55 + ring * 0.45) * twinkle;

    gl_FragColor = vec4(col * (1.0 + uHover * 1.1), a);
  }
`

const BASE_SIZE = 0.6

function StarSprite({
  star,
  compensation,
}: {
  star: UniverseStar
  compensation: number
}) {
  const { phrase, spot } = star
  const id = phrase.id
  const { discovered, selected, hovered, selectStar, setHovered, starRefs } = useUniverse()

  const mesh = useRef<THREE.Mesh>(null)
  const material = useRef<THREE.ShaderMaterial>(null)
  const hoverAmount = useRef(0)

  const visited = discovered.includes(id)
  const isSelected = selected?.phrase.id === id
  const isHovered = hovered?.id === id

  const uniforms = useMemo(
    () => ({
      uColor: { value: new THREE.Vector3(...hexToRgb(spot.color)) },
      uTime: { value: 0 },
      uPhase: { value: spot.phase },
      uHover: { value: 0 },
      uVisited: { value: 0 },
    }),
    [spot.color, spot.phase],
  )

  useEffect(() => {
    starRefs.current[id] = mesh.current
    return () => {
      delete starRefs.current[id]
    }
  }, [id, starRefs])

  useFrame((state, delta) => {
    const m = mesh.current
    const mat = material.current
    if (!m || !mat) return

    const t = state.clock.elapsedTime
    const dt = Math.min(0.05, delta)

    const targetHover = isHovered || isSelected ? 1 : 0
    hoverAmount.current += (targetHover - hoverAmount.current) * Math.min(1, dt * 9)

    const visitedAmount = visited ? 1 : 0
    mat.uniforms.uVisited.value +=
      (visitedAmount - mat.uniforms.uVisited.value) * Math.min(1, dt * 4)

    const pulse = 0.88 + 0.12 * Math.sin(t * 1.15 + spot.phase * 22)
    const scale =
      BASE_SIZE *
      spot.size *
      compensation *
      pulse *
      (1 + hoverAmount.current * 0.55) *
      (isSelected ? 1.25 : 1)

    m.scale.setScalar(scale)
    m.position.set(
      spot.x + Math.sin(t * 0.32 + spot.phase * 9) * 0.018,
      spot.y + Math.cos(t * 0.27 + spot.phase * 7) * 0.018,
      spot.z,
    )
    m.quaternion.copy(state.camera.quaternion)

    mat.uniforms.uTime.value = t
    mat.uniforms.uHover.value = hoverAmount.current
  })

  const handleOver = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation()
    if (e.nativeEvent.pointerType === 'touch') return
    setHovered({ id, x: e.nativeEvent.clientX, y: e.nativeEvent.clientY })
    document.body.style.cursor = 'pointer'
  }

  const handleOut = () => {
    setHovered(null)
    document.body.style.cursor = ''
  }

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation()
    setHovered(null)
    document.body.style.cursor = ''
    burstAt(e.nativeEvent.clientX, e.nativeEvent.clientY)
    selectStar(id)
  }

  return (
    <mesh
      ref={mesh}
      position={[spot.x, spot.y, spot.z]}
      renderOrder={30}
      onPointerOver={handleOver}
      onPointerOut={handleOut}
      onClick={handleClick}
    >
      <planeGeometry args={[1, 1]} />
      <shaderMaterial
        ref={material}
        vertexShader={VERT}
        fragmentShader={FRAG}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        depthTest={false}
        blending={THREE.AdditiveBlending}
      />
    </mesh>
  )
}

export function LoveStars({ compensation = 1 }: { compensation?: number }) {
  const { stars } = useUniverse()

  return (
    <group>
      {stars.map((star) => (
        <StarSprite key={star.phrase.id} star={star} compensation={compensation} />
      ))}
    </group>
  )
}
