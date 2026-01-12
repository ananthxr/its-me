import { useRef, useMemo, useEffect, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { PerspectiveCamera } from '@react-three/drei'
import * as THREE from 'three'

function Particles({ scrollY, mouseX, mouseY }) {
  const particlesRef = useRef()
  const lineRef = useRef()

  // Create particles
  const particleCount = 150
  const particles = useMemo(() => {
    const positions = new Float32Array(particleCount * 3)
    const connections = []

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 20
      positions[i * 3 + 1] = (Math.random() - 0.5) * 20
      positions[i * 3 + 2] = (Math.random() - 0.5) * 15
    }

    // Create connections between nearby particles (circuit board effect)
    for (let i = 0; i < particleCount; i++) {
      for (let j = i + 1; j < particleCount; j++) {
        const dx = positions[i * 3] - positions[j * 3]
        const dy = positions[i * 3 + 1] - positions[j * 3 + 1]
        const dz = positions[i * 3 + 2] - positions[j * 3 + 2]
        const distance = Math.sqrt(dx * dx + dy * dy + dz * dz)

        if (distance < 3) {
          connections.push(
            positions[i * 3], positions[i * 3 + 1], positions[i * 3 + 2],
            positions[j * 3], positions[j * 3 + 1], positions[j * 3 + 2]
          )
        }
      }
    }

    return {
      positions,
      connections: new Float32Array(connections)
    }
  }, [])

  useFrame((state, delta) => {
    if (particlesRef.current) {
      const positions = particlesRef.current.geometry.attributes.position.array

      for (let i = 0; i < particleCount; i++) {
        // Gentle floating motion
        positions[i * 3 + 1] += Math.sin(state.clock.elapsedTime + i) * 0.001

        // React to scroll
        const scrollEffect = scrollY * 0.00001
        positions[i * 3 + 2] += scrollEffect

        // React to mouse
        const mouseEffect = (mouseX * 0.000003 + mouseY * 0.000003)
        positions[i * 3] += mouseEffect
      }

      particlesRef.current.geometry.attributes.position.needsUpdate = true
    }

    // Rotate the entire particle system slightly
    if (particlesRef.current && lineRef.current) {
      particlesRef.current.rotation.y += delta * 0.05
      lineRef.current.rotation.y += delta * 0.05
    }
  })

  return (
    <group>
      {/* Particles */}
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
          size={0.08}
          color="#1a1a1a"
          transparent
          opacity={0.3}
          sizeAttenuation
        />
      </points>

      {/* Connection lines (circuit board effect) */}
      <lineSegments ref={lineRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={particles.connections.length / 3}
            array={particles.connections}
            itemSize={3}
          />
        </bufferGeometry>
        <lineBasicMaterial
          color="#1a1a1a"
          transparent
          opacity={0.08}
        />
      </lineSegments>
    </group>
  )
}

export default function ParticleField() {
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
    <div className="fixed inset-0 pointer-events-none z-0">
      <Canvas>
        <PerspectiveCamera makeDefault position={[0, 0, 8]} />
        <Particles
          scrollY={scrollY}
          mouseX={mousePosition.x}
          mouseY={mousePosition.y}
        />
      </Canvas>
    </div>
  )
}
