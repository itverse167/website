import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Center, Text3D } from '@react-three/drei'
import * as THREE from 'three'

const FONT_URL = `${import.meta.env.BASE_URL}fonts/helvetiker_bold.typeface.json`

/**
 * The real, extruded 3D "IT" wordmark at the center of the hero scene —
 * beveled geometry with a metallic blue-to-purple material, gently
 * rotating and bobbing in place.
 */
export default function ITVerse3DLogo() {
  const group = useRef<THREE.Group>(null)

  useFrame((state) => {
    if (!group.current) return
    const t = state.clock.getElapsedTime()
    group.current.rotation.y = Math.sin(t * 0.35) * 0.22
    group.current.position.y = Math.sin(t * 0.8) * 0.06
  })

  return (
    <group ref={group}>
      <Center>
        <Text3D
          font={FONT_URL}
          size={1.15}
          height={0.28}
          curveSegments={12}
          bevelEnabled
          bevelThickness={0.04}
          bevelSize={0.025}
          bevelSegments={5}
        >
          IT
          <meshPhysicalMaterial
            color="#0EA5E9"
            emissive="#3B1E8F"
            emissiveIntensity={0.35}
            metalness={0.85}
            roughness={0.22}
            clearcoat={0.6}
            clearcoatRoughness={0.25}
          />
        </Text3D>
      </Center>
      <pointLight position={[-2.5, 1.5, 2.5]} intensity={12} color="#00C6FF" distance={8} />
      <pointLight position={[2.5, -1, 2.5]} intensity={10} color="#B14CFF" distance={8} />
      <pointLight position={[0, 0, 3.5]} intensity={6} color="#ffffff" distance={6} />
    </group>
  )
}
