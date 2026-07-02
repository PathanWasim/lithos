import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { useTexture } from '@react-three/drei'
import * as THREE from 'three'
import type { Mesh } from 'three'

interface CloudsProps {
  radius?: number
}

export function Clouds({ radius = 1.005 }: CloudsProps) {
  const meshRef = useRef<Mesh>(null)

  const texture = useTexture(
    'https://cdn.jsdelivr.net/gh/mrdoob/three.js@r128/examples/textures/planets/earth_clouds_2048.png',
  )

  useFrame((_, delta) => {
    if (meshRef.current) {
      // Clouds rotate slightly faster than Earth
      meshRef.current.rotation.y += delta * 0.025
    }
  })

  return (
    <mesh ref={meshRef}>
      <sphereGeometry args={[radius, 64, 64]} />
      <meshPhongMaterial
        map={texture}
        transparent={true}
        opacity={0.5}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </mesh>
  )
}
