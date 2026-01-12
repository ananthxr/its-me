import { useRef, useMemo, useEffect, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { PerspectiveCamera, Text } from '@react-three/drei'
import * as THREE from 'three'

// PCB Component that disassembles on scroll
function PCBComponent({ position, scrollY, componentType = 'resistor' }) {
  const meshRef = useRef()
  const basePosition = useMemo(() => [...position], [position])

  useFrame((state, delta) => {
    if (meshRef.current) {
      // Disassemble based on scroll
      const scrollFactor = Math.min(scrollY / 1000, 3)
      const explosionRadius = scrollFactor * 2

      meshRef.current.position.x = basePosition[0] + Math.cos(basePosition[0] * 10) * explosionRadius
      meshRef.current.position.y = basePosition[1] + Math.sin(basePosition[1] * 10) * explosionRadius
      meshRef.current.position.z = basePosition[2] - scrollFactor * 1.5

      // Rotate components as they fly apart
      meshRef.current.rotation.x += delta * 0.5 * scrollFactor
      meshRef.current.rotation.y += delta * 0.3 * scrollFactor
    }
  })

  if (componentType === 'resistor') {
    return (
      <group ref={meshRef} position={position}>
        <mesh>
          <cylinderGeometry args={[0.05, 0.05, 0.3, 8]} />
          <meshBasicMaterial color="#8B4513" wireframe transparent opacity={0.3} />
        </mesh>
        <mesh position={[-0.2, 0, 0]}>
          <cylinderGeometry args={[0.02, 0.02, 0.1, 8]} rotation={[0, 0, Math.PI / 2]} />
          <meshBasicMaterial color="#C0C0C0" wireframe transparent opacity={0.3} />
        </mesh>
        <mesh position={[0.2, 0, 0]}>
          <cylinderGeometry args={[0.02, 0.02, 0.1, 8]} />
          <meshBasicMaterial color="#C0C0C0" wireframe transparent opacity={0.3} />
        </mesh>
      </group>
    )
  } else if (componentType === 'capacitor') {
    return (
      <group ref={meshRef} position={position}>
        <mesh>
          <cylinderGeometry args={[0.08, 0.08, 0.25, 16]} />
          <meshBasicMaterial color="#1a1a1a" wireframe transparent opacity={0.3} />
        </mesh>
        <mesh position={[0, 0.15, 0]}>
          <cylinderGeometry args={[0.02, 0.02, 0.1, 8]} />
          <meshBasicMaterial color="#C0C0C0" wireframe transparent opacity={0.3} />
        </mesh>
      </group>
    )
  } else {
    // IC Chip
    return (
      <group ref={meshRef} position={position}>
        <mesh>
          <boxGeometry args={[0.3, 0.05, 0.4]} />
          <meshBasicMaterial color="#1a1a1a" wireframe transparent opacity={0.3} />
        </mesh>
        {/* IC pins */}
        {[...Array(8)].map((_, i) => (
          <mesh key={i} position={[i * 0.04 - 0.14, -0.05, 0.22]}>
            <boxGeometry args={[0.02, 0.05, 0.02]} />
            <meshBasicMaterial color="#C0C0C0" wireframe transparent opacity={0.3} />
          </mesh>
        ))}
      </group>
    )
  }
}

function PCBBoard({ scrollY }) {
  const boardRef = useRef()
  const traceRef = useRef()

  useFrame((state, delta) => {
    if (boardRef.current) {
      const scrollFactor = Math.min(scrollY / 1000, 2)
      boardRef.current.rotation.x = -0.3 + scrollFactor * 0.5
      boardRef.current.rotation.y += delta * 0.1
      boardRef.current.position.z = -5 - scrollFactor * 2
    }
  })

  // PCB traces (circuit paths)
  const traceGeometry = useMemo(() => {
    const points = []
    for (let i = 0; i < 20; i++) {
      points.push(
        new THREE.Vector3(
          Math.random() * 2 - 1,
          Math.random() * 1.5 - 0.75,
          0.01
        )
      )
    }
    return new THREE.BufferGeometry().setFromPoints(points)
  }, [])

  return (
    <group ref={boardRef} position={[0, 0, -5]}>
      {/* PCB Board */}
      <mesh>
        <boxGeometry args={[2.5, 2, 0.05]} />
        <meshBasicMaterial color="#0a4d0a" wireframe transparent opacity={0.15} />
      </mesh>

      {/* Circuit traces */}
      <line ref={traceRef}>
        <bufferGeometry attach="geometry" {...traceGeometry} />
        <lineBasicMaterial color="#FFD700" transparent opacity={0.2} linewidth={2} />
      </line>

      {/* Electronic components on the board */}
      <PCBComponent position={[-0.6, 0.4, 0.05]} scrollY={scrollY} componentType="resistor" />
      <PCBComponent position={[0.6, 0.4, 0.05]} scrollY={scrollY} componentType="resistor" />
      <PCBComponent position={[-0.6, -0.3, 0.05]} scrollY={scrollY} componentType="capacitor" />
      <PCBComponent position={[0.6, -0.3, 0.05]} scrollY={scrollY} componentType="capacitor" />
      <PCBComponent position={[0, 0, 0.05]} scrollY={scrollY} componentType="ic" />
    </group>
  )
}

// Engine with pistons and crankshaft
function Engine({ scrollY, mouseX, mouseY }) {
  const engineRef = useRef()
  const pistonRefs = [useRef(), useRef(), useRef(), useRef()]

  useFrame((state, delta) => {
    if (engineRef.current) {
      engineRef.current.rotation.y += delta * 0.2
      engineRef.current.position.x = -4 + mouseX * 0.0001
      engineRef.current.position.y = 2 + mouseY * 0.0001

      // Animate pistons
      const time = state.clock.elapsedTime + scrollY * 0.001
      pistonRefs.forEach((ref, i) => {
        if (ref.current) {
          ref.current.position.y = Math.sin(time * 2 + i * Math.PI / 2) * 0.3
        }
      })
    }
  })

  return (
    <group ref={engineRef} position={[-4, 2, -6]}>
      {/* Engine block */}
      <mesh>
        <boxGeometry args={[1.5, 1, 1]} />
        <meshBasicMaterial color="#1a1a1a" wireframe transparent opacity={0.2} />
      </mesh>

      {/* Cylinders */}
      {[0, 1, 2, 3].map((i) => (
        <group key={i} position={[-0.6 + i * 0.4, 0.5, 0]}>
          {/* Cylinder */}
          <mesh>
            <cylinderGeometry args={[0.15, 0.15, 0.8, 16]} />
            <meshBasicMaterial color="#1a1a1a" wireframe transparent opacity={0.2} />
          </mesh>
          {/* Piston */}
          <mesh ref={pistonRefs[i]} position={[0, 0, 0]}>
            <cylinderGeometry args={[0.12, 0.12, 0.3, 16]} />
            <meshBasicMaterial color="#505050" wireframe transparent opacity={0.25} />
          </mesh>
        </group>
      ))}

      {/* Crankshaft */}
      <mesh position={[0, -0.7, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.08, 0.08, 1.6, 16]} />
        <meshBasicMaterial color="#1a1a1a" wireframe transparent opacity={0.2} />
      </mesh>
    </group>
  )
}

// Enhanced mechanical gear
function EngineeringGear({ position, scale, rotationSpeed, scrollY, reverse = false }) {
  const gearRef = useRef()

  useFrame((state, delta) => {
    if (gearRef.current) {
      const direction = reverse ? -1 : 1
      gearRef.current.rotation.z += delta * rotationSpeed * direction
      const scrollEffect = (scrollY * 0.00008) * rotationSpeed
      gearRef.current.rotation.z += scrollEffect * direction
      const originalZ = position[2]
      gearRef.current.position.z = originalZ + Math.sin(scrollY * 0.001) * 0.3
    }
  })

  const gearShape = useMemo(() => {
    const shape = new THREE.Shape()
    const teeth = 16
    const innerRadius = 0.5
    const outerRadius = 0.9
    const toothHeight = 0.15

    for (let i = 0; i < teeth; i++) {
      const angle1 = (i / teeth) * Math.PI * 2
      const angle2 = ((i + 0.4) / teeth) * Math.PI * 2
      const angle3 = ((i + 0.6) / teeth) * Math.PI * 2
      const angle4 = ((i + 1) / teeth) * Math.PI * 2

      if (i === 0) {
        shape.moveTo(Math.cos(angle1) * innerRadius, Math.sin(angle1) * innerRadius)
      }

      shape.lineTo(Math.cos(angle1) * outerRadius, Math.sin(angle1) * outerRadius)
      shape.lineTo(
        Math.cos(angle2) * (outerRadius + toothHeight),
        Math.sin(angle2) * (outerRadius + toothHeight)
      )
      shape.lineTo(
        Math.cos(angle3) * (outerRadius + toothHeight),
        Math.sin(angle3) * (outerRadius + toothHeight)
      )
      shape.lineTo(Math.cos(angle4) * outerRadius, Math.sin(angle4) * outerRadius)
      shape.lineTo(Math.cos(angle4) * innerRadius, Math.sin(angle4) * innerRadius)
    }
    shape.closePath()
    return shape
  }, [])

  const extrudeSettings = { steps: 1, depth: 0.15, bevelEnabled: false }

  return (
    <mesh ref={gearRef} position={position} scale={scale}>
      <extrudeGeometry args={[gearShape, extrudeSettings]} />
      <meshBasicMaterial color="#1a1a1a" wireframe transparent opacity={0.18} />
    </mesh>
  )
}

// CAD-style grid and technical drawing
function CADGrid({ scrollY }) {
  const gridRef = useRef()

  useFrame((state, delta) => {
    if (gridRef.current) {
      gridRef.current.material.opacity = 0.08 + Math.sin(scrollY * 0.001) * 0.02
    }
  })

  const gridSize = 20
  const divisions = 40

  return (
    <group position={[0, 0, -10]}>
      <gridHelper
        ref={gridRef}
        args={[gridSize, divisions, '#1a1a1a', '#1a1a1a']}
        rotation={[Math.PI / 2, 0, 0]}
      />
    </group>
  )
}

// Technical annotations
function TechnicalAnnotation({ position, text, scrollY }) {
  const textRef = useRef()

  useFrame((state, delta) => {
    if (textRef.current) {
      const scrollFactor = scrollY * 0.0005
      textRef.current.position.y = position[1] + Math.sin(scrollFactor + position[0]) * 0.5
    }
  })

  return (
    <Text
      ref={textRef}
      position={position}
      fontSize={0.15}
      color="#1a1a1a"
      anchorX="center"
      anchorY="middle"
      fillOpacity={0.3}
      font="/fonts/IBMPlexMono-Regular.ttf"
    >
      {text}
    </Text>
  )
}

// Main scene
function EngineeringScene({ scrollY, mouseX, mouseY }) {
  return (
    <>
      {/* CAD Grid background */}
      <CADGrid scrollY={scrollY} />

      {/* PCB that disassembles */}
      <PCBBoard scrollY={scrollY} />

      {/* Engine with animated pistons */}
      <Engine scrollY={scrollY} mouseX={mouseX} mouseY={mouseY} />

      {/* Gears */}
      <EngineeringGear
        position={[3, 2, -5]}
        scale={1.2}
        rotationSpeed={0.4}
        scrollY={scrollY}
      />
      <EngineeringGear
        position={[4, -1, -6]}
        scale={0.8}
        rotationSpeed={0.6}
        scrollY={scrollY}
        reverse={true}
      />
      <EngineeringGear
        position={[-3, -2, -4]}
        scale={1}
        rotationSpeed={0.5}
        scrollY={scrollY}
      />

      {/* Technical annotations */}
      <TechnicalAnnotation
        position={[-2, 3.5, -4]}
        text="F = ma"
        scrollY={scrollY}
      />
      <TechnicalAnnotation
        position={[3, 3, -4]}
        text="τ = I·α"
        scrollY={scrollY}
      />
      <TechnicalAnnotation
        position={[-4, -1, -4]}
        text="V = IR"
        scrollY={scrollY}
      />
      <TechnicalAnnotation
        position={[2, -3, -4]}
        text="P = VI"
        scrollY={scrollY}
      />
      <TechnicalAnnotation
        position={[0, 2.5, -3]}
        text="ω = 2πf"
        scrollY={scrollY}
      />
    </>
  )
}

export default function EngineeringBackground() {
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
        <EngineeringScene
          scrollY={scrollY}
          mouseX={mousePosition.x}
          mouseY={mousePosition.y}
        />
      </Canvas>
    </div>
  )
}
