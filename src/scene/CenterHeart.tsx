import { Suspense, useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { useTexture } from '@react-three/drei'
import * as THREE from 'three'
import { CONFIG } from '../config'

const VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

const SIGIL_FRAG = /* glsl */ `
  uniform float uPulse;
  uniform float uFill;
  varying vec2 vUv;

  void main() {
    vec2 p = (vUv - 0.5) * 2.0;
    vec2 q = vec2(p.x * 1.62, p.y * 1.34 - 0.05);

    float f = pow(q.x * q.x + q.y * q.y - 1.0, 3.0) - q.x * q.x * q.y * q.y * q.y;

    float inside = smoothstep(0.035, -0.06, f);
    float edge = exp(-abs(f) * 11.0);
    float bloom = exp(-abs(f) * 1.8);
    float radial = max(0.0, 1.0 - length(p));

    vec3 deep = vec3(0.30, 0.03, 0.075);
    vec3 hot = vec3(0.96, 0.84, 0.88);

    vec3 col = deep * (inside * 0.3 + bloom * 0.4) + hot * edge * 0.5;
    float a = inside * (0.09 + 0.07 * radial) * uFill + edge * 0.5 + bloom * 0.1;

    gl_FragColor = vec4(col * uPulse, a * uPulse);
  }
`

const HALO_FRAG = /* glsl */ `
  uniform float uPulse;
  uniform float uIntensity;
  varying vec2 vUv;
  void main() {
    float d = length(vUv - 0.5) * 2.0;
    float a = pow(max(0.0, 1.0 - d), 3.0);
    gl_FragColor = vec4(vec3(0.72, 0.06, 0.14), a * uIntensity * uPulse);
  }
`

const BACKING_FRAG = /* glsl */ `
  uniform float uOpacity;
  varying vec2 vUv;
  void main() {
    float d = length(vUv - 0.5) * 2.0;
    float a = pow(max(0.0, 1.0 - d), 1.5) * uOpacity;
    gl_FragColor = vec4(0.010, 0.007, 0.014, a);
  }
`

function Sigil({ fill = 1 }: { fill?: number }) {
  const material = useRef<THREE.ShaderMaterial>(null)
  const uniforms = useMemo(
    () => ({
      uPulse: { value: 1 },
      uFill: { value: fill },
    }),
    [fill],
  )

  useFrame((state) => {
    const mat = material.current
    if (!mat) return
    const t = state.clock.elapsedTime
    // latido doble, lento
    const beat =
      1 +
      0.055 * Math.exp(-Math.pow(((t % 5.6) - 0.25) * 7, 2)) +
      0.03 * Math.exp(-Math.pow(((t % 5.6) - 0.75) * 7, 2))
    mat.uniforms.uPulse.value = beat
  })

  return (
    <mesh renderOrder={20}>
      <planeGeometry args={[0.9, 0.9]} />
      <shaderMaterial
        ref={material}
        vertexShader={VERT}
        fragmentShader={SIGIL_FRAG}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        depthTest={false}
        blending={THREE.AdditiveBlending}
      />
    </mesh>
  )
}

function PhotoMedallion({ url }: { url: string }) {
  const texture = useTexture(url)
  const material = useRef<THREE.MeshBasicMaterial>(null)

  useEffect(() => {
    texture.colorSpace = THREE.SRGBColorSpace
  }, [texture])

  useFrame((state) => {
    const mat = material.current
    if (!mat) return
    const t = state.clock.elapsedTime
    const beat =
      1 +
      0.02 * Math.exp(-Math.pow(((t % 5.6) - 0.25) * 7, 2)) +
      0.012 * Math.exp(-Math.pow(((t % 5.6) - 0.75) * 7, 2))
    mat.opacity = 0.94 * beat
  })

  return (
    <group position={[0, 0, 0.01]}>
      <mesh>
        <circleGeometry args={[0.33, 72]} />
        <meshBasicMaterial
          ref={material}
          map={texture}
          transparent
          opacity={0.94}
          depthWrite={false}
          depthTest={false}
          toneMapped={false}
        />
      </mesh>
      <mesh position={[0, 0, 0.002]} renderOrder={21}>
        <ringGeometry args={[0.332, 0.342, 72]} />
        <meshBasicMaterial
          color="#A8A0AA"
          transparent
          opacity={0.45}
          depthWrite={false}
          depthTest={false}
        />
      </mesh>
      <mesh position={[0, 0, 0.004]} renderOrder={22}>
        <ringGeometry args={[0.352, 0.354, 72]} />
        <meshBasicMaterial
          color="#8B1029"
          transparent
          opacity={0.7}
          depthWrite={false}
          depthTest={false}
        />
      </mesh>
    </group>
  )
}

export function CenterHeart() {
  const halo = useRef<THREE.ShaderMaterial>(null)
  const haloUniforms = useMemo(
    () => ({ uPulse: { value: 1 }, uIntensity: { value: 0.2 } }),
    [],
  )
  const backingUniforms = useMemo(() => ({ uOpacity: { value: 0.96 } }), [])

  useFrame((state) => {
    const mat = halo.current
    if (!mat) return
    const t = state.clock.elapsedTime
    mat.uniforms.uPulse.value = 0.85 + 0.15 * Math.sin(t * 1.1)
  })

  return (
    <group position={[0, 0.06, 0.6]}>
      <mesh scale={[1.7, 1.7, 1]} renderOrder={18}>
        <planeGeometry args={[1, 1]} />
        <shaderMaterial
          vertexShader={VERT}
          fragmentShader={BACKING_FRAG}
          uniforms={backingUniforms}
          transparent
          depthWrite={false}
          depthTest={false}
        />
      </mesh>

      <mesh scale={[1.9, 1.9, 1]} renderOrder={19}>
        <planeGeometry args={[1, 1]} />
        <shaderMaterial
          ref={halo}
          vertexShader={VERT}
          fragmentShader={HALO_FRAG}
          uniforms={haloUniforms}
          transparent
          depthWrite={false}
          depthTest={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      <Sigil fill={CONFIG.centerPhoto ? 0.35 : 1} />

      {/* anillos ornamentales */}
      <mesh renderOrder={20}>
        <ringGeometry args={[0.505, 0.509, 96]} />
        <meshBasicMaterial
          color="#A8A0AA"
          transparent
          opacity={0.18}
          depthWrite={false}
          depthTest={false}
        />
      </mesh>
      <mesh renderOrder={20}>
        <ringGeometry args={[0.545, 0.547, 96]} />
        <meshBasicMaterial
          color="#8B1029"
          transparent
          opacity={0.22}
          depthWrite={false}
          depthTest={false}
        />
      </mesh>

      {CONFIG.centerPhoto ? (
        <Suspense fallback={null}>
          <PhotoMedallion url={CONFIG.centerPhoto} />
        </Suspense>
      ) : null}
    </group>
  )
}
