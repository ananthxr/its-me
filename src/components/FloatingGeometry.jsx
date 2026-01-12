import { useRef, useEffect, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, PerspectiveCamera } from '@react-three/drei'
import * as THREE from 'three'

function WireframeShape({ position, rotation, scale, scrollY, mouseX, mouseY }) {
  const meshRef = useRef()

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.3
      meshRef.current.rotation.y += delta * 0.2

      // React to scroll
      meshRef.current.position.y = position[1] + scrollY * 0.002

      // React to mouse movement
      meshRef.current.rotation.z = mouseX * 0.0005
      meshRef.current.position.x = position[0] + mouseX * 0.00005
    }
  })

  return (
    <mesh ref={meshRef} position={position} rotation={rotation} scale={scale}>
      <octahedronGeometry args={[1, 0]} />
      <meshBasicMaterial
        color="#1a1a1a"
        wireframe
        transparent
        opacity={0.15}
      />
    </mesh>
  )
}

function TorusShape({ position, rotation, scale, scrollY, mouseX, mouseY }) {
  const meshRef = useRef()

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.2
      meshRef.current.rotation.y += delta * 0.4

      // React to scroll
      meshRef.current.position.y = position[1] - scrollY * 0.003

      // React to mouse movement
      meshRef.current.position.x = position[0] + mouseY * 0.00008
    }
  })

  return (
    <mesh ref={meshRef} position={position} rotation={rotation} scale={scale}>
      <torusGeometry args={[1, 0.3, 16, 32]} />
      <meshBasicMaterial
        color="#1a1a1a"
        wireframe
        transparent
        opacity={0.12}
      />
    </mesh>
  )
}

function IcosahedronShape({ position, rotation, scale, scrollY, mouseX, mouseY }) {
  const meshRef = useRef()

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.15
      meshRef.current.rotation.y += delta * 0.25
      meshRef.current.rotation.z += delta * 0.1

      // React to scroll
      meshRef.current.position.y = position[1] + scrollY * 0.0015

      // React to mouse movement
      meshRef.current.position.x = position[0] - mouseX * 0.00006
      meshRef.current.position.z = position[2] + mouseY * 0.00004
    }
  })

  return (
    <mesh ref={meshRef} position={position} rotation={rotation} scale={scale}>
      <icosahedronGeometry args={[1, 0]} />
      <meshBasicMaterial
        color="#1a1a1a"
        wireframe
        transparent
        opacity={0.13}
      />
    </mesh>
  )
}

export default function FloatingGeometry() {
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
        <PerspectiveCamera makeDefault position={[0, 0, 10]} />

        {/* Multiple geometric shapes scattered across the scene */}
        <WireframeShape
          position={[-4, 2, -5]}
          rotation={[0, 0, 0]}
          scale={1.5}
          scrollY={scrollY}
          mouseX={mousePosition.x}
          mouseY={mousePosition.y}
        />
        <TorusShape
          position={[5, -1, -8]}
          rotation={[0, 0, 0]}
          scale={1.2}
          scrollY={scrollY}
          mouseX={mousePosition.x}
          mouseY={mousePosition.y}
        />
        <IcosahedronShape
          position={[-3, -3, -6]}
          rotation={[0, 0, 0]}
          scale={1.8}
          scrollY={scrollY}
          mouseX={mousePosition.x}
          mouseY={mousePosition.y}
        />
        <WireframeShape
          position={[4, 4, -7]}
          rotation={[1, 1, 0]}
          scale={1}
          scrollY={scrollY}
          mouseX={mousePosition.x}
          mouseY={mousePosition.y}
        />
        <TorusShape
          position={[-5, -2, -9]}
          rotation={[1, 0, 1]}
          scale={0.8}
          scrollY={scrollY}
          mouseX={mousePosition.x}
          mouseY={mousePosition.y}
        />
        <IcosahedronShape
          position={[2, -4, -5]}
          rotation={[0, 1, 0]}
          scale={1.3}
          scrollY={scrollY}
          mouseX={mousePosition.x}
          mouseY={mousePosition.y}
        />
      </Canvas>
    </div>
  )
}
