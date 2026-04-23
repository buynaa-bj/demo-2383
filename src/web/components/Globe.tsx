import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

function createEarthTexture() {
  const canvas = document.createElement('canvas')
  canvas.width = 1024
  canvas.height = 512
  const ctx = canvas.getContext('2d')!

  // Deep ocean gradient
  const grad = ctx.createLinearGradient(0, 0, 0, 512)
  grad.addColorStop(0, '#082244')
  grad.addColorStop(0.3, '#0d3575')
  grad.addColorStop(0.5, '#0e3d80')
  grad.addColorStop(0.7, '#0d3575')
  grad.addColorStop(1, '#082244')
  ctx.fillStyle = grad
  ctx.fillRect(0, 0, 1024, 512)

  // Ocean shimmer
  ctx.fillStyle = 'rgba(30,80,160,0.15)'
  for (let i = 0; i < 30; i++) {
    const x = Math.random() * 1024
    const y = 100 + Math.random() * 312
    ctx.beginPath()
    ctx.ellipse(x, y, 60 + Math.random() * 80, 8 + Math.random() * 12, Math.random(), 0, Math.PI * 2)
    ctx.fill()
  }

  const landColors = ['#2d6e3e', '#3a8a4e', '#4aaa5e', '#1e5a30', '#2a7040', '#358048']

  const drawContinent = (
    cx: number, cy: number,
    points: [number, number][],
    color: string
  ) => {
    ctx.save()
    ctx.translate(cx, cy)
    ctx.fillStyle = color
    ctx.beginPath()
    if (points.length > 0) {
      ctx.moveTo(points[0][0], points[0][1])
      for (let i = 1; i < points.length; i++) {
        const prev = points[i - 1]
        const curr = points[i]
        const cx2 = (prev[0] + curr[0]) / 2
        const cy2 = (prev[1] + curr[1]) / 2
        ctx.quadraticCurveTo(prev[0], prev[1], cx2, cy2)
      }
      ctx.closePath()
    }
    ctx.fill()

    // Highlight
    ctx.fillStyle = 'rgba(255,255,255,0.04)'
    ctx.fill()

    // Shadow edge
    ctx.strokeStyle = 'rgba(0,0,0,0.15)'
    ctx.lineWidth = 1.5
    ctx.stroke()

    ctx.restore()
  }

  // North America
  drawContinent(180, 130, [
    [0, -70], [30, -60], [50, -30], [45, 0], [30, 20],
    [10, 30], [-10, 40], [-35, 30], [-55, 10], [-60, -20],
    [-50, -50], [-20, -70]
  ], landColors[0])

  // South America
  drawContinent(220, 260, [
    [0, -45], [25, -30], [30, 0], [20, 30], [10, 55],
    [-5, 60], [-20, 50], [-28, 20], [-25, -10], [-15, -35]
  ], landColors[1])

  // Europe
  drawContinent(490, 110, [
    [0, -30], [20, -20], [25, 0], [15, 20], [0, 25],
    [-20, 15], [-25, -5], [-15, -25]
  ], landColors[2])

  // Africa
  drawContinent(505, 210, [
    [0, -60], [35, -40], [45, -10], [40, 30], [20, 70],
    [0, 80], [-20, 70], [-38, 30], [-40, -10], [-30, -45]
  ], landColors[3])

  // Asia (large)
  drawContinent(640, 110, [
    [0, -55], [80, -45], [130, -20], [140, 10], [120, 35],
    [80, 50], [40, 55], [10, 45], [-20, 30], [-35, 5],
    [-30, -30], [-10, -55]
  ], landColors[0])

  // India peninsula
  drawContinent(670, 195, [
    [-10, -20], [15, -18], [22, 0], [15, 25], [0, 32],
    [-15, 22], [-20, 0]
  ], landColors[4])

  // Southeast Asia / Indonesia hint
  drawContinent(760, 230, [
    [0, -10], [20, -5], [25, 5], [15, 12], [0, 10], [-10, 0]
  ], landColors[5])

  // Australia
  drawContinent(790, 320, [
    [0, -30], [35, -20], [45, 0], [35, 25], [10, 35],
    [-15, 30], [-30, 10], [-28, -15]
  ], landColors[1])

  // Greenland
  drawContinent(310, 55, [
    [0, -25], [18, -15], [20, 0], [10, 18], [-8, 20],
    [-20, 8], [-18, -15]
  ], '#d0e8f0')

  // Ice caps
  const iceGrad = ctx.createLinearGradient(0, 0, 0, 50)
  iceGrad.addColorStop(0, '#ffffff')
  iceGrad.addColorStop(1, 'rgba(200,228,255,0)')
  ctx.fillStyle = iceGrad
  ctx.fillRect(0, 0, 1024, 40)

  const iceGrad2 = ctx.createLinearGradient(0, 470, 0, 512)
  iceGrad2.addColorStop(0, 'rgba(200,228,255,0)')
  iceGrad2.addColorStop(1, '#e8f4ff')
  ctx.fillStyle = iceGrad2
  ctx.fillRect(0, 470, 1024, 42)

  // Cloud patches
  ctx.fillStyle = 'rgba(255,255,255,0.22)'
  const clouds = [
    [150, 80, 70, 9], [380, 150, 60, 8], [600, 90, 55, 8],
    [200, 200, 50, 7], [500, 280, 65, 8], [800, 170, 45, 7],
    [100, 330, 40, 6], [700, 350, 55, 8]
  ]
  clouds.forEach(([x, y, rx, ry]) => {
    ctx.beginPath()
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2)
    ctx.fill()
  })

  return new THREE.CanvasTexture(canvas)
}

interface GlobeProps {
  rotationRef: React.MutableRefObject<number>
  speedRef: React.MutableRefObject<number>
}

export function Globe({ rotationRef, speedRef }: GlobeProps) {
  const globeRef = useRef<THREE.Mesh>(null)
  const cloudsRef = useRef<THREE.Mesh>(null)
  const atmosphereRef = useRef<THREE.Mesh>(null)

  const earthTexture = useMemo(() => createEarthTexture(), [])

  useFrame((_, delta) => {
    const speed = speedRef.current
    // Globe rotates with character running speed — same direction
    // Character runs on top, globe Y-axis spin = character movement
    const rotSpeed = delta * (0.08 + speed * 1.2)

    if (globeRef.current) {
      globeRef.current.rotation.y += rotSpeed
      rotationRef.current = globeRef.current.rotation.y
    }
    if (cloudsRef.current) {
      cloudsRef.current.rotation.y += rotSpeed * 0.85
    }
    if (atmosphereRef.current) {
      atmosphereRef.current.rotation.y += rotSpeed * 0.4
    }
  })

  return (
    <group>
      {/* Far outer glow */}
      <mesh>
        <sphereGeometry args={[2.55, 32, 32]} />
        <meshBasicMaterial color="#1a40c0" transparent opacity={0.04} side={THREE.BackSide} />
      </mesh>

      {/* Atmosphere rim */}
      <mesh ref={atmosphereRef}>
        <sphereGeometry args={[2.22, 64, 64]} />
        <meshBasicMaterial color="#2255d0" transparent opacity={0.09} side={THREE.BackSide} />
      </mesh>

      {/* Inner atmosphere */}
      <mesh>
        <sphereGeometry args={[2.1, 48, 48]} />
        <meshBasicMaterial color="#4080ff" transparent opacity={0.05} side={THREE.BackSide} />
      </mesh>

      {/* Globe sphere */}
      <mesh ref={globeRef} castShadow receiveShadow>
        <sphereGeometry args={[2.0, 64, 64]} />
        <meshStandardMaterial
          map={earthTexture}
          roughness={0.65}
          metalness={0.05}
          emissive="#071838"
          emissiveIntensity={0.06}
        />
      </mesh>

      {/* Cloud layer */}
      <mesh ref={cloudsRef}>
        <sphereGeometry args={[2.05, 48, 48]} />
        <meshStandardMaterial
          color="#ffffff"
          transparent
          opacity={0.16}
          roughness={1}
          metalness={0}
          depthWrite={false}
        />
      </mesh>
    </group>
  )
}
