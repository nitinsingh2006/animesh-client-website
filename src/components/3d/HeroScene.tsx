"use client"

import { Suspense, useRef, useState } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import { Float, MeshDistortMaterial, Environment, Lightformer } from "@react-three/drei"
import * as THREE from "three"

function useRandomIds(count: number) {
  const [ids] = useState(() => Array.from({ length: count }, () => Math.random()))
  return ids
}

function GuitarShape({ mouse }: { mouse: React.MutableRefObject<{ x: number; y: number }> }) {
  const meshRef = useRef<THREE.Mesh>(null!)
  const groupRef = useRef<THREE.Group>(null!)
  const randomIds = useRandomIds(6)

  useFrame((state) => {
    const t = state.clock.elapsedTime
    if (meshRef.current) {
      meshRef.current.rotation.x = Math.sin(t * 0.3) * 0.2
      meshRef.current.rotation.y = Math.sin(t * 0.2) * 0.3
      meshRef.current.scale.setScalar(1 + Math.sin(t * 0.5) * 0.05)
    }
    if (groupRef.current) {
      groupRef.current.position.x = THREE.MathUtils.lerp(
        groupRef.current.position.x,
        mouse.current.x * 0.5,
        0.05,
      )
      groupRef.current.position.y = THREE.MathUtils.lerp(
        groupRef.current.position.y,
        mouse.current.y * 0.5,
        0.05,
      )
    }
  })

  return (
    <group ref={groupRef}>
      <Float speed={2} rotationIntensity={0.3} floatIntensity={1}>
        <mesh ref={meshRef} position={[0, 0, 0]}>
          <torusKnotGeometry args={[1.2, 0.4, 128, 16]} />
          <MeshDistortMaterial
            color="#C8A84E"
            emissive="#C8A84E"
            emissiveIntensity={0.15}
            roughness={0.2}
            metalness={0.8}
            distort={0.15}
            speed={2}
          />
        </mesh>
      </Float>

      {[0, 1, 2, 3, 4, 5].map((i) => (
        <Float
          key={i}
          speed={1.5 + randomIds[i] * 0.5}
          rotationIntensity={0.2}
          floatIntensity={0.5}
        >
          <mesh
            position={[
              Math.sin((i / 6) * Math.PI * 2) * 3.5,
              Math.cos((i / 6) * Math.PI * 2) * 3.5,
              -1 + randomIds[i],
            ]}
          >
            <sphereGeometry args={[0.06, 16, 16]} />
            <meshBasicMaterial color="#C8A84E" />
          </mesh>
        </Float>
      ))}
    </group>
  )
}

function Particles() {
  const count = 200
  const [positions] = useState(() => {
    const pos = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 15
      pos[i * 3 + 1] = (Math.random() - 0.5) * 15
      pos[i * 3 + 2] = (Math.random() - 0.5) * 15
    }
    return pos
  })

  const ref = useRef<THREE.Points>(null!)

  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.elapsedTime * 0.02
      ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.01) * 0.1
    }
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.03} color="#C8A84E" transparent opacity={0.6} sizeAttenuation />
    </points>
  )
}

export default function HeroScene() {
  const mouse = useRef({ x: 0, y: 0 })

  return (
    <div
      className="absolute inset-0"
      onMouseMove={(e) => {
        mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1
        mouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1
      }}
    >
      <Canvas camera={{ position: [0, 0, 6], fov: 45 }}>
        <Suspense fallback={null}>
          <ambientLight intensity={0.5} />
          <directionalLight position={[5, 5, 5]} intensity={1} />
          <pointLight position={[-5, -5, -5]} intensity={0.5} color="#C8A84E" />
          <spotLight
            position={[0, 5, 5]}
            angle={0.3}
            penumbra={1}
            intensity={0.8}
            color="#C8A84E"
          />

          <GuitarShape mouse={mouse} />
          <Particles />

          <Environment preset="sunset">
            <Lightformer form="ring" color="#C8A84E" intensity={0.5} position={[0, 5, -5]} />
          </Environment>
        </Suspense>
      </Canvas>
    </div>
  )
}
