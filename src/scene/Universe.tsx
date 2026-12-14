import { Suspense } from 'react'
import { Canvas, useThree } from '@react-three/fiber'
import { CenterHeart } from './CenterHeart'
import { HeartNebula } from './HeartNebula'
import { LoveStars } from './LoveStars'
import { Meteors } from './Meteors'
import { CosmicDust, Starfield } from './Backdrop'
import { CameraRig } from './CameraRig'

function Galaxy() {
  const { viewport } = useThree()

  const isNarrow = viewport.width < 5
  const targetHeight = viewport.height * (isNarrow ? 0.48 : 0.62)
  const targetWidth = viewport.width * (isNarrow ? 0.86 : 0.62)
  const scale = Math.min(targetHeight / 5.47, targetWidth / 5.28)
  const compensation = Math.min(1.9, Math.max(1, 0.82 / Math.sqrt(scale)))

  return (
    <group scale={scale} position={[0, isNarrow ? -0.02 : 0.12, 0]}>
      <HeartNebula />
      <CenterHeart />
      <LoveStars compensation={compensation} />
    </group>
  )
}

export function Universe() {
  return (
    <div className="absolute inset-0 z-0">
      <Canvas
        flat
        dpr={[1, 1.75]}
        gl={{
          antialias: true,
          alpha: false,
          powerPreference: 'high-performance',
          stencil: false,
        }}
        camera={{ position: [0, 0, 8], fov: 45, near: 0.1, far: 160 }}
      >
        <color attach="background" args={['#030205']} />
        <Suspense fallback={null}>
          <CameraRig />
          <Starfield />
          <Galaxy />
          <Meteors />
          <CosmicDust />
        </Suspense>
      </Canvas>
    </div>
  )
}
