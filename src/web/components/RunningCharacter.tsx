import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

interface RunningCharacterProps {
  speedRef: React.MutableRefObject<number>
}

export function RunningCharacter({ speedRef }: RunningCharacterProps) {
  const groupRef = useRef<THREE.Group>(null)
  const leftLegRef = useRef<THREE.Group>(null)
  const rightLegRef = useRef<THREE.Group>(null)
  const leftArmRef = useRef<THREE.Group>(null)
  const rightArmRef = useRef<THREE.Group>(null)
  const bodyRef = useRef<THREE.Group>(null)
  const timeRef = useRef(0)

  // Character sits on top of globe surface, facing camera (+Z direction)
  // Globe radius = 2.0, character stands at Y = 2.0 + offset
  const GLOBE_RADIUS = 2.0
  const FOOT_OFFSET = 0.05 // feet to globe surface gap

  useFrame((_, delta) => {
    const speed = speedRef.current
    timeRef.current += delta * (0.8 + speed * 5)
    const t = timeRef.current

    const runAmp = Math.min(0.45 + speed * 0.5, 0.95)
    const runFreq = 1.0 + speed * 2.5

    // Legs pivot from hip (top of leg group)
    if (leftLegRef.current) {
      leftLegRef.current.rotation.x = Math.sin(t * runFreq) * runAmp
    }
    if (rightLegRef.current) {
      rightLegRef.current.rotation.x = -Math.sin(t * runFreq) * runAmp
    }
    // Arms swing opposite to legs
    if (leftArmRef.current) {
      leftArmRef.current.rotation.x = -Math.sin(t * runFreq) * runAmp * 0.65
    }
    if (rightArmRef.current) {
      rightArmRef.current.rotation.x = Math.sin(t * runFreq) * runAmp * 0.65
    }
    // Subtle body bob
    if (bodyRef.current) {
      bodyRef.current.position.y = Math.abs(Math.sin(t * runFreq * 2)) * 0.015
    }
  })

  // Character is placed on top of globe (Y axis), facing +Z (toward camera)
  // Total height from feet to head top ≈ 0.55
  // Feet sit at Y = GLOBE_RADIUS + FOOT_OFFSET
  // So group base at GLOBE_RADIUS + FOOT_OFFSET
  const baseY = GLOBE_RADIUS + FOOT_OFFSET

  const goldMat = { color: '#c9a227', roughness: 0.35, metalness: 0.4 }
  const skinMat = { color: '#f5c5a0', roughness: 0.8, metalness: 0 }
  const darkMat = { color: '#1a1a2e', roughness: 0.9, metalness: 0 }
  const shoeMat = { color: '#d4a820', roughness: 0.45, metalness: 0.3 }

  return (
    // position: on top of globe, facing camera (no X/Z offset, centered)
    // rotation: face toward camera = no rotation needed (character Z+ = camera direction)
    <group ref={groupRef} position={[0, baseY, 0]}>
      <group ref={bodyRef}>

        {/* === LEGS (pivot from hip) === */}
        {/* Left leg hip pivot at y=0 (ground level of torso) */}
        <group ref={leftLegRef} position={[0.045, 0, 0]}>
          {/* Upper leg */}
          <mesh position={[0, -0.075, 0]} castShadow>
            <boxGeometry args={[0.055, 0.15, 0.055]} />
            <meshStandardMaterial {...darkMat} />
          </mesh>
          {/* Lower leg */}
          <mesh position={[0, -0.2, 0.01]} castShadow>
            <boxGeometry args={[0.048, 0.12, 0.048]} />
            <meshStandardMaterial color="#0f0f1e" roughness={0.9} metalness={0} />
          </mesh>
          {/* Shoe */}
          <mesh position={[0, -0.265, 0.028]} castShadow>
            <boxGeometry args={[0.06, 0.03, 0.09]} />
            <meshStandardMaterial {...shoeMat} />
          </mesh>
        </group>

        {/* Right leg */}
        <group ref={rightLegRef} position={[-0.045, 0, 0]}>
          <mesh position={[0, -0.075, 0]} castShadow>
            <boxGeometry args={[0.055, 0.15, 0.055]} />
            <meshStandardMaterial {...darkMat} />
          </mesh>
          <mesh position={[0, -0.2, 0.01]} castShadow>
            <boxGeometry args={[0.048, 0.12, 0.048]} />
            <meshStandardMaterial color="#0f0f1e" roughness={0.9} metalness={0} />
          </mesh>
          <mesh position={[0, -0.265, 0.028]} castShadow>
            <boxGeometry args={[0.06, 0.03, 0.09]} />
            <meshStandardMaterial {...shoeMat} />
          </mesh>
        </group>

        {/* === TORSO === */}
        <mesh position={[0, 0.13, 0]} castShadow>
          <boxGeometry args={[0.14, 0.18, 0.09]} />
          <meshStandardMaterial {...goldMat} />
        </mesh>

        {/* Chest detail stripe */}
        <mesh position={[0, 0.13, 0.046]}>
          <boxGeometry args={[0.04, 0.12, 0.005]} />
          <meshStandardMaterial color="#ffe082" roughness={0.3} metalness={0.5} emissive="#c9a227" emissiveIntensity={0.2} />
        </mesh>

        {/* === ARMS (pivot from shoulder) === */}
        {/* Left arm */}
        <group ref={leftArmRef} position={[0.1, 0.185, 0]}>
          {/* Upper arm */}
          <mesh position={[0, -0.06, 0]} castShadow>
            <boxGeometry args={[0.045, 0.12, 0.045]} />
            <meshStandardMaterial {...goldMat} />
          </mesh>
          {/* Forearm */}
          <mesh position={[0, -0.155, 0.005]} castShadow>
            <boxGeometry args={[0.038, 0.1, 0.038]} />
            <meshStandardMaterial {...skinMat} />
          </mesh>
          {/* Hand */}
          <mesh position={[0, -0.215, 0]} castShadow>
            <boxGeometry args={[0.042, 0.04, 0.042]} />
            <meshStandardMaterial {...skinMat} />
          </mesh>
        </group>

        {/* Right arm */}
        <group ref={rightArmRef} position={[-0.1, 0.185, 0]}>
          <mesh position={[0, -0.06, 0]} castShadow>
            <boxGeometry args={[0.045, 0.12, 0.045]} />
            <meshStandardMaterial {...goldMat} />
          </mesh>
          <mesh position={[0, -0.155, 0.005]} castShadow>
            <boxGeometry args={[0.038, 0.1, 0.038]} />
            <meshStandardMaterial {...skinMat} />
          </mesh>
          <mesh position={[0, -0.215, 0]} castShadow>
            <boxGeometry args={[0.042, 0.04, 0.042]} />
            <meshStandardMaterial {...skinMat} />
          </mesh>
        </group>

        {/* === NECK === */}
        <mesh position={[0, 0.245, 0]} castShadow>
          <cylinderGeometry args={[0.03, 0.035, 0.06, 8]} />
          <meshStandardMaterial {...skinMat} />
        </mesh>

        {/* === HEAD === */}
        <mesh position={[0, 0.325, 0]} castShadow>
          <boxGeometry args={[0.13, 0.13, 0.12]} />
          <meshStandardMaterial {...skinMat} />
        </mesh>

        {/* Hair top */}
        <mesh position={[0, 0.395, 0]} castShadow>
          <boxGeometry args={[0.132, 0.05, 0.122]} />
          <meshStandardMaterial color="#1a0800" roughness={0.9} metalness={0} />
        </mesh>

        {/* Hair back */}
        <mesh position={[0, 0.36, -0.065]} castShadow>
          <boxGeometry args={[0.13, 0.08, 0.02]} />
          <meshStandardMaterial color="#1a0800" roughness={0.9} metalness={0} />
        </mesh>

        {/* Eyes — facing +Z (camera direction) */}
        <mesh position={[0.035, 0.33, 0.062]}>
          <sphereGeometry args={[0.014, 8, 8]} />
          <meshBasicMaterial color="#111122" />
        </mesh>
        <mesh position={[-0.035, 0.33, 0.062]}>
          <sphereGeometry args={[0.014, 8, 8]} />
          <meshBasicMaterial color="#111122" />
        </mesh>
        {/* Eye shine */}
        <mesh position={[0.038, 0.334, 0.073]}>
          <sphereGeometry args={[0.005, 6, 6]} />
          <meshBasicMaterial color="#ffffff" />
        </mesh>
        <mesh position={[-0.032, 0.334, 0.073]}>
          <sphereGeometry args={[0.005, 6, 6]} />
          <meshBasicMaterial color="#ffffff" />
        </mesh>

        {/* Smile */}
        <mesh position={[0, 0.305, 0.063]} rotation={[0, 0, 0]}>
          <torusGeometry args={[0.022, 0.006, 6, 12, Math.PI]} />
          <meshBasicMaterial color="#c06040" />
        </mesh>

        {/* Subtle emissive rim — gold outline */}
        <mesh position={[0, 0.13, 0]}>
          <boxGeometry args={[0.145, 0.185, 0.095]} />
          <meshBasicMaterial color="#c9a227" transparent opacity={0.08} side={THREE.BackSide} />
        </mesh>

      </group>
    </group>
  )
}
