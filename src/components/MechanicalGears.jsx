import { useRef, useEffect, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { PerspectiveCamera } from '@react-three/drei'
import * as THREE from 'three'

function Gear({ position, scale, rotationSpeed, scrollY, reverse = false }) {
  const gearRef = useRef()

  useFrame((state, delta) => {
    if (gearRef.current) {
      // Base rotation
      const direction = reverse ? -1 : 1
      gearRef.current.rotation.z += delta * rotationSpeed * direction

      // Scroll effect - speeds up rotation based on scroll
      const scrollEffect = (scrollY * 0.00005) * rotationSpeed
      gearRef.current.rotation.z += scrollEffect * direction

      // Subtle depth movement on scroll
      const originalZ = position[2]
      gearRef.current.position.z = originalZ + Math.sin(scrollY * 0.001) * 0.5
    }
  })

  // Create gear shape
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

    gearShape.lineTo(
      Math.cos(angle1) * outerRadius,
      Math.sin(angle1) * outerRadius
    )
    gearShape.lineTo(
      Math.cos(angle2) * (outerRadius + toothHeight),
      Math.sin(angle2) * (outerRadius + toothHeight)
    )
    gearShape.lineTo(
      Math.cos(angle3) * (outerRadius + toothHeight),
      Math.sin(angle3) * (outerRadius + toothHeight)
    )
    gearShape.lineTo(
      Math.cos(angle4) * outerRadius,
      Math.sin(angle4) * outerRadius
    )
    gearShape.lineTo(
      Math.cos(angle4) * innerRadius,
      Math.sin(angle4) * innerRadius
    )
  }
  gearShape.closePath()

  const extrudeSettings = {
    steps: 1,
    depth: 0.1,
    bevelEnabled: false,
  }

  return (
    <mesh ref={gearRef} position={position} scale={scale}>
      <extrudeGeometry args={[gearShape, extrudeSettings]} />
      <meshBasicMaterial
        color="#1a1a1a"
        wireframe
        transparent
        opacity={0.15}
      />
    </mesh>
  )
}

function CircuitLines({ scrollY }) {
  const linesRef = useRef()

  useFrame((state, delta) => {
    if (linesRef.current) {
      // Animate opacity based on scroll
      const opacity = 0.08 + Math.sin(scrollY * 0.001) * 0.02
      linesRef.current.material.opacity = Math.max(0.05, Math.min(0.12, opacity))
    }
  })

  // Create circuit-like connection lines
  const points = [
    new THREE.Vector3(-3, 2, -2),
    new THREE.Vector3(-1, 1.5, -2),
    new THREE.Vector3(1, 1.5, -2),
    new THREE.Vector3(3, 2, -2),
  ]

  const points2 = [
    new THREE.Vector3(-3, -2, -2),
    new THREE.Vector3(-1, -1.5, -2),
    new THREE.Vector3(1, -1.5, -2),
    new THREE.Vector3(3, -2, -2),
  ]

  return (
    <group>
      <line>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={points.length}
            array={new Float32Array(points.flatMap(p => [p.x, p.y, p.z]))}
            itemSize={3}
          />
        </bufferGeometry>
        <lineBasicMaterial color="#1a1a1a" transparent opacity={0.08} />
      </line>
      <line ref={linesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={points2.length}
            array={new Float32Array(points2.flatMap(p => [p.x, p.y, p.z]))}
            itemSize={3}
          />
        </bufferGeometry>
        <lineBasicMaterial color="#1a1a1a" transparent opacity={0.08} />
      </line>
    </group>
  )
}

export default function MechanicalGears() {
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY)
    }

    window.addEventListener('scroll', handleScroll)

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none z-0">
      <Canvas>
        <PerspectiveCamera makeDefault position={[0, 0, 8]} />

        {/* Multiple interlocking gears */}
        <Gear
          position={[-2, 1, -3]}
          scale={1}
          rotationSpeed={0.5}
          scrollY={scrollY}
        />
        <Gear
          position={[2, 1, -3]}
          scale={0.8}
          rotationSpeed={0.7}
          scrollY={scrollY}
          reverse={true}
        />
        <Gear
          position={[0, -1, -3]}
          scale={1.2}
          rotationSpeed={0.4}
          scrollY={scrollY}
        />
        <Gear
          position={[-3, -2, -4]}
          scale={0.6}
          rotationSpeed={0.8}
          scrollY={scrollY}
          reverse={true}
        />
        <Gear
          position={[3, -2, -4]}
          scale={0.7}
          rotationSpeed={0.6}
          scrollY={scrollY}
        />

        <CircuitLines scrollY={scrollY} />
      </Canvas>
    </div>
  )
}
