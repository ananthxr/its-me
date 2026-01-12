import { useRef, useMemo, useEffect, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { PerspectiveCamera } from '@react-three/drei'
import * as THREE from 'three'

// Floating wireframe shapes
function WireframeShape({ position, rotation, scale, scrollY, mouseX, mouseY, type = 'octahedron' }) {
  const meshRef = useRef()

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.3
      meshRef.current.rotation.y += delta * 0.2
      meshRef.current.position.y = position[1] + scrollY * 0.002
      meshRef.current.rotation.z = mouseX * 0.0005
      meshRef.current.position.x = position[0] + mouseX * 0.00005
    }
  })

  const geometry = type === 'octahedron' ? (
    <octahedronGeometry args={[1, 0]} />
  ) : type === 'torus' ? (
    <torusGeometry args={[1, 0.3, 16, 32]} />
  ) : (
    <icosahedronGeometry args={[1, 0]} />
  )

  return (
    <mesh ref={meshRef} position={position} rotation={rotation} scale={scale}>
      {geometry}
      <meshBasicMaterial color="#1a1a1a" wireframe transparent opacity={0.12} />
    </mesh>
  )
}

// Particle system with connections
function ParticleSystem({ scrollY, mouseX, mouseY }) {
  const particlesRef = useRef()
  const lineRef = useRef()

  const particleCount = 120
  const particles = useMemo(() => {
    const positions = new Float32Array(particleCount * 3)
    const connections = []

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 18
      positions[i * 3 + 1] = (Math.random() - 0.5) * 18
      positions[i * 3 + 2] = (Math.random() - 0.5) * 12
    }

    for (let i = 0; i < particleCount; i++) {
      for (let j = i + 1; j < particleCount; j++) {
        const dx = positions[i * 3] - positions[j * 3]
        const dy = positions[i * 3 + 1] - positions[j * 3 + 1]
        const dz = positions[i * 3 + 2] - positions[j * 3 + 2]
        const distance = Math.sqrt(dx * dx + dy * dy + dz * dz)

        if (distance < 2.5) {
          connections.push(
            positions[i * 3], positions[i * 3 + 1], positions[i * 3 + 2],
            positions[j * 3], positions[j * 3 + 1], positions[j * 3 + 2]
          )
        }
      }
    }

    return { positions, connections: new Float32Array(connections) }
  }, [])

  useFrame((state, delta) => {
    if (particlesRef.current) {
      const positions = particlesRef.current.geometry.attributes.position.array

      for (let i = 0; i < particleCount; i++) {
        positions[i * 3 + 1] += Math.sin(state.clock.elapsedTime + i) * 0.001
        positions[i * 3 + 2] += scrollY * 0.00001
        const mouseEffect = (mouseX * 0.000003 + mouseY * 0.000003)
        positions[i * 3] += mouseEffect
      }

      particlesRef.current.geometry.attributes.position.needsUpdate = true
    }

    if (particlesRef.current && lineRef.current) {
      particlesRef.current.rotation.y += delta * 0.05
      lineRef.current.rotation.y += delta * 0.05
    }
  })

  return (
    <group>
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={particleCount}
            array={particles.positions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.06}
          color="#1a1a1a"
          transparent
          opacity={0.25}
          sizeAttenuation
        />
      </points>

      <lineSegments ref={lineRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={particles.connections.length / 3}
            array={particles.connections}
            itemSize={3}
          />
        </bufferGeometry>
        <lineBasicMaterial color="#1a1a1a" transparent opacity={0.06} />
      </lineSegments>
    </group>
  )
}

// Mechanical gear
function Gear({ position, scale, rotationSpeed, scrollY, reverse = false }) {
  const gearRef = useRef()

  useFrame((state, delta) => {
    if (gearRef.current) {
      const direction = reverse ? -1 : 1
      gearRef.current.rotation.z += delta * rotationSpeed * direction
      const scrollEffect = (scrollY * 0.00005) * rotationSpeed
      gearRef.current.rotation.z += scrollEffect * direction
      const originalZ = position[2]
      gearRef.current.position.z = originalZ + Math.sin(scrollY * 0.001) * 0.3
    }
  })

  const gearShape = new THREE.Shape()
  const teeth = 12
  const innerRadius = 0.6
  const outerRadius = 1
  const toothHeight = 0.2

  for (let i = 0; i < teeth; i++) {
    const angle1 = (i / teeth) * Math.PI * 2
    const angle2 = ((i + 0.4) / teeth) * Math.PI * 2
    const angle3 = ((i + 0.6) / teeth) * Math.PI * 2
    const angle4 = ((i + 1) / teeth) * Math.PI * 2

    if (i === 0) {
      gearShape.moveTo(
        Math.cos(angle1) * innerRadius,
        Math.sin(angle1) * innerRadius
      )
    }

    gearShape.lineTo(Math.cos(angle1) * outerRadius, Math.sin(angle1) * outerRadius)
    gearShape.lineTo(
      Math.cos(angle2) * (outerRadius + toothHeight),
      Math.sin(angle2) * (outerRadius + toothHeight)
    )
    gearShape.lineTo(
      Math.cos(angle3) * (outerRadius + toothHeight),
      Math.sin(angle3) * (outerRadius + toothHeight)
    )
    gearShape.lineTo(Math.cos(angle4) * outerRadius, Math.sin(angle4) * outerRadius)
    gearShape.lineTo(Math.cos(angle4) * innerRadius, Math.sin(angle4) * innerRadius)
  }
  gearShape.closePath()

  const extrudeSettings = { steps: 1, depth: 0.1, bevelEnabled: false }

  return (
    <mesh ref={gearRef} position={position} scale={scale}>
      <extrudeGeometry args={[gearShape, extrudeSettings]} />
      <meshBasicMaterial color="#1a1a1a" wireframe transparent opacity={0.12} />
    </mesh>
  )
}

// Main scene
function Scene({ scrollY, mouseX, mouseY }) {
  return (
    <>
      {/* Wireframe shapes */}
      <WireframeShape
        position={[-4, 3, -6]}
        rotation={[0, 0, 0]}
        scale={1.2}
        scrollY={scrollY}
        mouseX={mouseX}
        mouseY={mouseY}
        type="octahedron"
      />
      <WireframeShape
        position={[4, -2, -7]}
        rotation={[0, 0, 0]}
        scale={0.9}
        scrollY={scrollY}
        mouseX={mouseX}
        mouseY={mouseY}
        type="torus"
      />
      <WireframeShape
        position={[-3, -3, -5]}
        rotation={[0, 0, 0]}
        scale={1.5}
        scrollY={scrollY}
        mouseX={mouseX}
        mouseY={mouseY}
        type="icosahedron"
      />

      {/* Particle system */}
      <ParticleSystem scrollY={scrollY} mouseX={mouseX} mouseY={mouseY} />

      {/* Gears */}
      <Gear position={[-2, 1.5, -4]} scale={0.8} rotationSpeed={0.4} scrollY={scrollY} />
      <Gear position={[2, 0.5, -5]} scale={0.6} rotationSpeed={0.6} scrollY={scrollY} reverse={true} />
      <Gear position={[0, -2, -3.5]} scale={1} rotationSpeed={0.3} scrollY={scrollY} />
    </>
  )
}

export default function Interactive3DBackground() {
  const [scrollY, setScrollY] = useState(0)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY)
    }

    const handleMouseMove = (e) => {
      setMousePosition({
        x: e.clientX - window.innerWidth / 2,
        y: e.clientY - window.innerHeight / 2,
      })
    }

    window.addEventListener('scroll', handleScroll)
    window.addEventListener('mousemove', handleMouseMove)

    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('mousemove', handleMouseMove)
    }
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none" style={{ zIndex: 0 }}>
      <Canvas>
        <PerspectiveCamera makeDefault position={[0, 0, 10]} />
        <Scene
          scrollY={scrollY}
          mouseX={mousePosition.x}
          mouseY={mousePosition.y}
        />
      </Canvas>
    </div>
  )
}
