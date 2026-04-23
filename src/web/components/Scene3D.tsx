import { useRef, useEffect, Suspense } from 'react'
import { Canvas, useThree, useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { StarField } from './StarField'
import { Globe } from './Globe'
import { RunningCharacter } from './RunningCharacter'
import { Moon } from './Moon'

interface SceneInnerProps {
  scrollProgress: number
  speedRef: React.MutableRefObject<number>
}

function SceneInner({ scrollProgress, speedRef }: SceneInnerProps) {
  const { camera } = useThree()
  const globeRotRef = useRef(0)
  const targetCamPos = useRef(new THREE.Vector3(0, 3.5, 6.5))
  const currentCamPos = useRef(new THREE.Vector3(0, 3.5, 6.5))
  const targetLookAt = useRef(new THREE.Vector3(0, 0, 0))
  const currentLookAt = useRef(new THREE.Vector3(0, 0, 0))

  useEffect(() => {
    // Start camera: slightly elevated, looking at globe from front-above
    // Globe top is at Y=2, character at Y=2.4
    // Camera at Y=3.5, Z=6.5 — sees globe from waist up + character on top
    camera.position.set(0, 3.5, 6.5)
    camera.lookAt(0, 1.2, 0)
  }, [camera])

  useFrame((_, delta) => {
    const s = scrollProgress

    let tx = 0, ty = 3.5, tz = 6.5
    let lx = 0, ly = 1.2, lz = 0

    if (s < 0.08) {
      // Hero — camera static, slightly pull back
      const t = s / 0.08
      tz = 6.5 + t * 0.8
      ty = 3.5
    } else if (s < 0.18) {
      // Globe fades in — gentle zoom in
      const t = (s - 0.08) / 0.10
      tz = 7.3 - t * 1.5
      ty = 3.5
      ly = 1.2
    } else if (s < 0.55) {
      // Main running scene — camera floats gently side to side
      // Globe stays center, char runs on top, camera ~45° elevated
      const t = (s - 0.18) / 0.37
      // Very slight pendulum drift left→right
      tx = Math.sin(t * Math.PI) * 1.0
      ty = 3.5 - t * 0.3
      tz = 5.8 + Math.cos(t * Math.PI * 0.5) * 0.4
      lx = tx * 0.15
      ly = 1.4 - t * 0.2
    } else if (s < 0.70) {
      // Cinematic zoom toward globe
      const t = (s - 0.55) / 0.15
      const e = t * t * (3 - 2 * t) // smoothstep
      tx = 0
      ty = 3.2 - e * 2.0
      tz = 5.8 - e * 3.2
      ly = 1.2 - e * 1.8
    } else if (s < 0.82) {
      // Surface approach
      const t = (s - 0.70) / 0.12
      const e = t * t * (3 - 2 * t)
      tx = 0
      ty = 1.2 - e * 1.8
      tz = 2.6 + e * 0.8
      ly = -0.2 - e * 0.8
    } else {
      // Gallery / city
      tx = 0
      ty = -0.6
      tz = 3.4
      ly = -1.0
    }

    targetCamPos.current.set(tx, ty, tz)
    targetLookAt.current.set(lx, ly, lz)

    currentCamPos.current.lerp(targetCamPos.current, delta * 2.2)
    currentLookAt.current.lerp(targetLookAt.current, delta * 2.0)

    camera.position.copy(currentCamPos.current)
    camera.lookAt(currentLookAt.current)
  })

  return (
    <>
      {/*
        LIGHTING:
        - Main sun light: from front-above (camera side, slightly above), warm
          This hits the character face-on as they face the camera
        - Subtle blue fill from behind/below (space ambient)
        - Rim gold from behind character (depth)
      */}

      {/* Ambient — deep space blue, low */}
      <ambientLight intensity={0.18} color="#1a2a5a" />

      {/* SUN — front-above, warm white/yellow, hits character face + globe front */}
      <directionalLight
        position={[1, 6, 8]}
        intensity={2.2}
        color="#fff5d0"
        castShadow
        shadow-mapSize={[1024, 1024]}
      />

      {/* Secondary sun fill — slightly left, softer */}
      <pointLight position={[-3, 4, 7]} intensity={0.6} color="#ffe8a0" />

      {/* Space blue fill — behind/below globe */}
      <pointLight position={[0, -4, -6]} intensity={0.35} color="#3060d0" />

      {/* Rim light — behind character, gold tint */}
      <pointLight position={[0, 3, -7]} intensity={0.45} color="#c9a227" />

      {/* Side atmosphere scatter */}
      <pointLight position={[6, 1, 2]} intensity={0.2} color="#4080ff" />

      <Suspense fallback={null}>
        <StarField count={2500} />
        <Moon />
        <Globe rotationRef={globeRotRef} speedRef={speedRef} />
        <RunningCharacter speedRef={speedRef} />
      </Suspense>
    </>
  )
}

interface Scene3DProps {
  scrollProgress: number
  speedRef: React.MutableRefObject<number>
}

export function Scene3D({ scrollProgress, speedRef }: Scene3DProps) {
  return (
    <div id="canvas-container">
      <Canvas
        shadows
        camera={{ fov: 50, near: 0.1, far: 500 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: false }}
        style={{
          background: 'radial-gradient(ellipse at 50% 60%, #050d2e 0%, #020818 50%, #000005 100%)'
        }}
      >
        <SceneInner scrollProgress={scrollProgress} speedRef={speedRef} />
      </Canvas>
    </div>
  )
}
