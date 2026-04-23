import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export function Moon() {
  const moonRef = useRef<THREE.Mesh>(null)
  const glowRef = useRef<THREE.Mesh>(null)

  useFrame((_, delta) => {
    if (moonRef.current) {
      moonRef.current.rotation.y += delta * 0.05
    }
  })

  return (
    <group position={[12, 4, -8]}>
      {/* Glow aura */}
      <mesh ref={glowRef}>
        <sphereGeometry args={[0.65, 16, 16]} />
        <meshBasicMaterial
          color="#c8d8ff"
          transparent
          opacity={0.12}
          side={THREE.BackSide}
        />
      </mesh>
      {/* Soft atmosphere */}
      <mesh>
        <sphereGeometry args={[0.55, 16, 16]} />
        <meshBasicMaterial
          color="#a0b8e8"
          transparent
          opacity={0.08}
          side={THREE.BackSide}
        />
      </mesh>
      {/* Moon body */}
      <mesh ref={moonRef}>
        <sphereGeometry args={[0.38, 32, 32]} />
        <meshStandardMaterial
          color="#c0cce0"
          roughness={0.9}
          metalness={0.0}
          emissive="#8090b0"
          emissiveIntensity={0.15}
        />
      </mesh>
      {/* Crater details */}
      <mesh position={[0.1, 0.15, 0.3]}>
        <circleGeometry args={[0.05, 8]} />
        <meshBasicMaterial color="#9099b0" transparent opacity={0.4} />
      </mesh>
      <mesh position={[-0.12, -0.08, 0.34]}>
        <circleGeometry args={[0.035, 8]} />
        <meshBasicMaterial color="#9099b0" transparent opacity={0.4} />
      </mesh>
    </group>
  )
}
