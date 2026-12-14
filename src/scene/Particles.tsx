import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import type { ParticleLayer } from '../lib/heart'

const VERT = /* glsl */ `
  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uDrift;
  uniform float uSize;
  uniform float uTwinkle;
  uniform vec3 uTint;

  attribute float aSize;
  attribute float aPhase;
  attribute vec3 aColor;
  attribute float aAlpha;

  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vec3 p = position;
    float t = uTime;

    p.x += sin(t * 0.11 + aPhase * 6.2831 + p.y * 0.9) * uDrift;
    p.y += cos(t * 0.09 + aPhase * 5.1071 + p.x * 1.1) * uDrift;
    p.z += sin(t * 0.07 + aPhase * 3.7) * uDrift * 0.7;

    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;

    float twinkle = mix(1.0, 0.7 + 0.3 * sin(t * 0.85 + aPhase * 21.0), uTwinkle);
    gl_PointSize = aSize * uSize * uPixelRatio * (250.0 / max(0.1, -mv.z)) * mix(1.0, twinkle, 0.6);

    vColor = aColor * uTint;
    vAlpha = aAlpha * twinkle;
  }
`

const FRAG = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vec2 uv = gl_PointCoord - 0.5;
    float d = length(uv) * 2.0;
    if (d > 1.0) discard;
    float a = pow(1.0 - d, 2.5);
    gl_FragColor = vec4(vColor, a * vAlpha);
  }
`

type Props = {
  layer: ParticleLayer
  size?: number
  drift?: number
  renderOrder?: number
  additive?: boolean
  twinkle?: number
  tint?: [number, number, number]
}

export function Particles({
  layer,
  size = 1,
  drift = 0.05,
  renderOrder = 0,
  additive = true,
  twinkle = 1,
  tint = [1, 1, 1],
}: Props) {
  const material = useRef<THREE.ShaderMaterial>(null)

  const geometry = useMemo(() => {
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(layer.positions, 3))
    g.setAttribute('aColor', new THREE.BufferAttribute(layer.colors, 3))
    g.setAttribute('aSize', new THREE.BufferAttribute(layer.sizes, 1))
    g.setAttribute('aPhase', new THREE.BufferAttribute(layer.phases, 1))
    g.setAttribute('aAlpha', new THREE.BufferAttribute(layer.alphas, 1))
    g.setDrawRange(0, layer.count)
    g.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 0, 0), 60)
    return g
  }, [layer])

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPixelRatio: { value: 1 },
      uDrift: { value: drift },
      uSize: { value: size },
      uTwinkle: { value: twinkle },
      uTint: { value: new THREE.Vector3(...tint) },
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  )

  useFrame((state) => {
    const mat = material.current
    if (!mat) return
    mat.uniforms.uTime.value = state.clock.elapsedTime
    mat.uniforms.uPixelRatio.value = state.gl.getPixelRatio()
  })

  return (
    <points geometry={geometry} frustumCulled={false} renderOrder={renderOrder}>
      <shaderMaterial
        ref={material}
        vertexShader={VERT}
        fragmentShader={FRAG}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        depthTest={false}
        blending={additive ? THREE.AdditiveBlending : THREE.NormalBlending}
      />
    </points>
  )
}
