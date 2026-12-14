import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

const FRAG = /* glsl */ `
  uniform float uOpacity;
  uniform vec3 uColor;
  varying vec2 vUv;

  void main() {
    float tail = pow(vUv.x, 2.6);
    float band = exp(-pow((vUv.y - 0.5) * 13.0, 2.0));
    float head = pow(vUv.x, 14.0);
    vec3 col = mix(uColor, vec3(1.0), head * 0.9);
    float a = band * tail * uOpacity;
    if (a < 0.002) discard;
    gl_FragColor = vec4(col, a);
  }
`

type Meteor = {
  start: [number, number, number]
  dir: [number, number]
  travel: number
  length: number
  period: number
  offset: number
  speed: number
  color: string
}

function createMeteors(): Meteor[] {
  const rnd = (() => {
    let s = 424242
    return () => {
      s = (s * 1664525 + 1013904223) % 4294967296
      return s / 4294967296
    }
  })()

  return Array.from({ length: 5 }, (_, i) => {
    const fromLeft = i % 2 === 0
    const y = -3.5 + rnd() * 7
    return {
      start: [fromLeft ? -13 : 13, y + 3.5, -2 + rnd() * 4] as [number, number, number],
      dir: [fromLeft ? 1 : -1, -0.55 - rnd() * 0.35] as [number, number],
      travel: 24 + rnd() * 8,
      length: 1.6 + rnd() * 2.6,
      period: 11 + rnd() * 9,
      offset: rnd() * 14,
      speed: 0.9 + rnd() * 0.5,
      color: i % 3 === 0 ? '#8B1029' : i % 3 === 1 ? '#A8A0AA' : '#5B0D24',
    }
  })
}

function MeteorStreak({ meteor }: { meteor: Meteor }) {
  const mesh = useRef<THREE.Mesh>(null)
  const material = useRef<THREE.ShaderMaterial>(null)

  const uniforms = useMemo(
    () => ({
      uOpacity: { value: 0 },
      uColor: {
        value: new THREE.Vector3(
          ...(() => {
            const n = parseInt(meteor.color.slice(1), 16)
            return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255]
          })(),
        ),
      },
    }),
    [meteor.color],
  )

  const angle = Math.atan2(meteor.dir[1], meteor.dir[0])

  useFrame((state) => {
    const m = mesh.current
    const mat = material.current
    if (!m || !mat) return

    const t = (state.clock.elapsedTime * meteor.speed + meteor.offset) % meteor.period
    const p = t / meteor.period

    m.position.set(
      meteor.start[0] + meteor.dir[0] * p * meteor.travel,
      meteor.start[1] + meteor.dir[1] * p * meteor.travel,
      meteor.start[2],
    )
    m.rotation.z = angle
    mat.uniforms.uOpacity.value = Math.pow(Math.sin(Math.PI * p), 2.2) * 0.85
  })

  return (
    <mesh
      ref={mesh}
      renderOrder={35}
      scale={[meteor.length, 0.045, 1]}
      position={meteor.start}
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

export function Meteors() {
  const meteors = useMemo(createMeteors, [])
  return (
    <group>
      {meteors.map((m, i) => (
        <MeteorStreak key={i} meteor={m} />
      ))}
    </group>
  )
}
