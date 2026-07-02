import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import type { Mesh } from 'three'

// Atmosphere shader — creates a limb-glow effect around the Earth
const atmosphereVertexShader = `
  varying vec3 vNormal;
  varying vec3 vPosition;

  void main() {
    vNormal = normalize(normalMatrix * normal);
    vPosition = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

const atmosphereFragmentShader = `
  uniform vec3 uAtmosphereColor;
  uniform float uAtmosphereIntensity;
  varying vec3 vNormal;

  void main() {
    float intensity = pow(uAtmosphereIntensity - dot(vNormal, vec3(0.0, 0.0, 1.0)), 3.0);
    intensity = clamp(intensity, 0.0, 1.0);
    gl_FragColor = vec4(uAtmosphereColor, intensity * 0.8);
  }
`

interface AtmosphereProps {
  radius?: number
}

export function Atmosphere({ radius = 1.02 }: AtmosphereProps) {
  const meshRef = useRef<Mesh>(null)

  const uniforms = {
    uAtmosphereColor: { value: new THREE.Color(0x4488ff) },
    uAtmosphereIntensity: { value: 0.82 },
  }

  useFrame(() => {
    // Atmosphere doesn't need animation; it's static
  })

  return (
    <mesh ref={meshRef} scale={[radius * 1.04, radius * 1.04, radius * 1.04]}>
      <sphereGeometry args={[1, 64, 64]} />
      <shaderMaterial
        vertexShader={atmosphereVertexShader}
        fragmentShader={atmosphereFragmentShader}
        uniforms={uniforms}
        blending={THREE.AdditiveBlending}
        side={THREE.BackSide}
        transparent={true}
        depthWrite={false}
      />
    </mesh>
  )
}
