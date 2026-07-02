import { useRef, useCallback, useEffect } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { useTexture, OrbitControls } from '@react-three/drei'
import * as THREE from 'three'
import type { Mesh, DirectionalLight } from 'three'
import { Atmosphere } from './Atmosphere'
import { Clouds } from './Clouds'
import { Hotspots } from './Hotspots'
import type { GeoHotspot } from '@/types'

interface EarthProps {
  hotspots: GeoHotspot[]
  selectedHotspotId: string | null
  onSelectHotspot: (id: string | null) => void
  autoRotate?: boolean
}

export function Earth({
  hotspots,
  selectedHotspotId,
  onSelectHotspot,
  autoRotate = true,
}: EarthProps) {
  const earthRef = useRef<Mesh>(null)
  const lightRef = useRef<DirectionalLight>(null)
  const { camera } = useThree()
  const isUserInteracting = useRef(false)

  // Use high quality textures from Three.js CDN
  const [colorMap, normalMap, specularMap] = useTexture([
    'https://cdn.jsdelivr.net/gh/mrdoob/three.js@r128/examples/textures/planets/earth_atmos_2048.jpg',
    'https://cdn.jsdelivr.net/gh/mrdoob/three.js@r128/examples/textures/planets/earth_normal_2048.jpg',
    'https://cdn.jsdelivr.net/gh/mrdoob/three.js@r128/examples/textures/planets/earth_specular_2048.jpg',
  ])

  // Apply texture settings
  ;[colorMap, normalMap, specularMap].forEach((tex) => {
    tex.colorSpace = THREE.SRGBColorSpace
    tex.anisotropy = 8
  })

  useFrame((_, delta) => {
    if (earthRef.current && autoRotate && !isUserInteracting.current) {
      earthRef.current.rotation.y += delta * 0.08
    }
  })

  const setInitialCamera = useCallback(() => {
    camera.position.set(0, 0, 2.8)
  }, [camera])

  useEffect(() => {
    setInitialCamera()
  }, [setInitialCamera])

  return (
    <group>
      {/* Sun-like directional light */}
      <directionalLight
        ref={lightRef}
        position={[5, 3, 5]}
        intensity={2.5}
        color="#fff8f0"
        castShadow
      />

      {/* Ambient for the dark side */}
      <ambientLight intensity={0.08} color="#223366" />

      {/* Earth mesh */}
      <mesh
        ref={earthRef}
        onPointerDown={() => {
          isUserInteracting.current = true
        }}
        onPointerUp={() => {
          isUserInteracting.current = false
        }}
        onClick={(e) => {
          e.stopPropagation()
          // Deselect if clicking empty space
          onSelectHotspot(null)
        }}
      >
        <sphereGeometry args={[1, 64, 64]} />
        <meshPhongMaterial
          map={colorMap}
          normalMap={normalMap}
          specularMap={specularMap}
          specular={new THREE.Color(0x333344)}
          shininess={8}
          normalScale={new THREE.Vector2(0.85, 0.85)}
        />
      </mesh>

      {/* Clouds layer */}
      <Clouds radius={1.005} />

      {/* Atmosphere glow */}
      <Atmosphere radius={1.0} />

      {/* Geological hotspot markers */}
      <Hotspots
        hotspots={hotspots}
        selectedId={selectedHotspotId}
        onSelect={onSelectHotspot}
      />

      {/* OrbitControls */}
      <OrbitControls
        enablePan={false}
        enableZoom={true}
        minDistance={1.6}
        maxDistance={4.5}
        rotateSpeed={0.5}
        zoomSpeed={0.8}
        onStart={() => {
          isUserInteracting.current = true
        }}
        onEnd={() => {
          setTimeout(() => {
            isUserInteracting.current = false
          }, 2000)
        }}
      />
    </group>
  )
}
