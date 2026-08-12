import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import ITVerse3DLogo from './ITVerse3DLogo'

function Rings() {
  const g1 = useRef<THREE.Group>(null)
  const g2 = useRef<THREE.Group>(null)
  const g3 = useRef<THREE.Group>(null)

  useFrame((_, delta) => {
    if (g1.current) g1.current.rotation.z += delta * 0.08
    if (g2.current) g2.current.rotation.z -= delta * 0.05
    if (g3.current) g3.current.rotation.x += delta * 0.04
  })

  return (
    <>
      <group ref={g1}>
        <mesh rotation={[Math.PI / 2.15, 0, 0]}>
          <torusGeometry args={[2.6, 0.012, 16, 120]} />
          <meshBasicMaterial color="#00C6FF" transparent opacity={0.55} />
        </mesh>
      </group>
      <group ref={g2}>
        <mesh rotation={[Math.PI / 1.8, 0.3, 0]}>
          <torusGeometry args={[3.05, 0.008, 16, 120]} />
          <meshBasicMaterial color="#7A3CFF" transparent opacity={0.4} />
        </mesh>
      </group>
      <group ref={g3}>
        <mesh rotation={[0.2, 0, 0]}>
          <torusGeometry args={[3.4, 0.006, 16, 120]} />
          <meshBasicMaterial color="#00D4A4" transparent opacity={0.28} />
        </mesh>
      </group>
    </>
  )
}

function Globe() {
  const ref = useRef<THREE.Mesh>(null)
  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.06
  })
  return (
    <mesh ref={ref}>
      <icosahedronGeometry args={[2.15, 2]} />
      <meshBasicMaterial color="#0EA5E9" wireframe transparent opacity={0.16} />
    </mesh>
  )
}

function Particles({ count = 180 }: { count?: number }) {
  const points = useRef<THREE.Points>(null)
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const r = 2.8 + Math.random() * 2.4
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
      arr[i * 3 + 2] = r * Math.cos(phi)
    }
    return arr
  }, [count])

  useFrame((_, delta) => {
    if (points.current) points.current.rotation.y += delta * 0.03
  })

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color="#7DD8FF" size={0.028} sizeAttenuation transparent opacity={0.75} />
    </points>
  )
}

function MouseRig({ children }: { children: React.ReactNode }) {
  const group = useRef<THREE.Group>(null)
  useFrame((state) => {
    if (!group.current) return
    const x = state.pointer.x * 0.22
    const y = state.pointer.y * 0.14
    group.current.rotation.y += (x - group.current.rotation.y) * 0.04
    group.current.rotation.x += (-y - group.current.rotation.x) * 0.04
  })
  return <group ref={group}>{children}</group>
}

interface HeroSceneProps {
  reduced?: boolean
}

/** The 3D centerpiece behind the ITVerse hero wordmark: orbital rings, a wireframe globe, and ambient particles. */
export default function HeroScene({ reduced = false }: HeroSceneProps) {
  return (
    <Canvas
      camera={{ position: [0, 0, 8.2], fov: 42 }}
      dpr={[1, 1.6]}
      gl={{ antialias: true, alpha: true }}
      style={{ position: 'absolute', inset: 0 }}
    >
      <MouseRig>
        <Rings />
        <Globe />
        {!reduced && <Particles />}
        <ITVerse3DLogo />
      </MouseRig>
      <ambientLight intensity={0.4} />
    </Canvas>
  )
}
