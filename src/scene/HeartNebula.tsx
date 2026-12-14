import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import {
  buildClouds,
  buildCore,
  buildDarkVeins,
  buildHaze,
  buildRim,
  buildStardust,
} from '../lib/heart'
import { Particles } from './Particles'

const GLOW_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

const GLOW_FRAG = /* glsl */ `
  uniform vec3 uColor;
  uniform float uIntensity;
  varying vec2 vUv;
  void main() {
    float d = length(vUv - 0.5) * 2.0;
    float a = pow(max(0.0, 1.0 - d), 3.2);
    gl_FragColor = vec4(uColor, a * uIntensity);
  }
`

function GlowPlane({
  scale,
  color,
  intensity,
  position = [0, 0, -1],
}: {
  scale: [number, number]
  color: string
  intensity: number
  position?: [number, number, number]
}) {
  const uniforms = useMemo(
    () => ({
      uColor: { value: new THREE.Vector3(...hexToVec(color)) },
      uIntensity: { value: intensity },
    }),
    [color, intensity],
  )

  return (
    <mesh position={position} scale={[scale[0], scale[1], 1]} renderOrder={-2} frustumCulled={false}>
      <planeGeometry args={[1, 1]} />
      <shaderMaterial
        vertexShader={GLOW_VERT}
        fragmentShader={GLOW_FRAG}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        depthTest={false}
        blending={THREE.AdditiveBlending}
      />
    </mesh>
  )
}

function hexToVec(hex: string): [number, number, number] {
  const h = hex.replace('#', '')
  const n = parseInt(h, 16)
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255]
}

export function HeartNebula() {
  const mobile = useMemo(
    () => typeof window !== 'undefined' && window.innerWidth < 820,
    [],
  )

  const clouds = useMemo(() => buildClouds(mobile ? 7200 : 20000, 11), [mobile])
  const haze = useMemo(() => buildHaze(mobile ? 220 : 520, 17), [mobile])
  const rim = useMemo(() => buildRim(mobile ? 2400 : 5600, 23), [mobile])
  const core = useMemo(() => buildCore(mobile ? 900 : 2600, 37), [mobile])
  const stardust = useMemo(() => buildStardust(mobile ? 900 : 2800, 53), [mobile])
  const veins = useMemo(() => buildDarkVeins(mobile ? 420 : 1000, 71), [mobile])

  const group = useRef<THREE.Group>(null)

  useFrame((state) => {
    const g = group.current
    if (!g) return
    const t = state.clock.elapsedTime
    g.rotation.z = Math.sin(t * 0.045) * 0.022
    g.rotation.x = Math.sin(t * 0.035) * 0.012
  })

  return (
    <group ref={group}>
      {/* halos volumétricos */}
      <GlowPlane scale={[20, 20]} color="#10182D" intensity={0.14} position={[0, 0.6, -5]} />
      <GlowPlane scale={[16, 16]} color="#24112F" intensity={0.18} position={[0, 0.3, -4.2]} />
      <GlowPlane scale={[7.5, 7.5]} color="#392044" intensity={0.3} position={[2.4, 1.1, -2.6]} />
      <GlowPlane scale={[5, 5]} color="#392044" intensity={0.26} position={[-2.2, -1.5, -2.4]} />
      <GlowPlane scale={[13, 13]} color="#450A1C" intensity={0.2} position={[0, -0.2, -3.2]} />
      <GlowPlane scale={[9.5, 9.5]} color="#8B1029" intensity={0.15} position={[0, 0.1, -2.1]} />
      <GlowPlane scale={[5.6, 5.6]} color="#5B0D24" intensity={0.2} position={[0, 0.35, -1.2]} />
      <GlowPlane scale={[3.4, 3.4]} color="#E8DCE5" intensity={0.03} position={[0, 0.1, -0.9]} />

      <Particles layer={haze} size={1} drift={0.09} renderOrder={0} twinkle={0.15} tint={[1, 0.58, 0.32]} />
      <Particles layer={clouds} size={1} drift={0.07} renderOrder={1} twinkle={0.25} tint={[1, 0.6, 0.34]} />
      <Particles layer={rim} size={1.05} drift={0.03} renderOrder={2} twinkle={0.45} tint={[1, 0.5, 0.28]} />
      <Particles layer={core} size={1.2} drift={0.05} renderOrder={3} twinkle={0.5} tint={[1, 0.62, 0.36]} />
      <Particles layer={stardust} size={0.9} drift={0.04} renderOrder={4} twinkle={1} tint={[1, 0.96, 0.98]} />
      <Particles layer={veins} size={1} drift={0.02} renderOrder={5} additive={false} twinkle={0.1} />
    </group>
  )
}
