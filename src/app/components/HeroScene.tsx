import { Environment, Float, Lightformer, OrbitControls, Sparkles } from '@react-three/drei'
import { Canvas, useFrame } from '@react-three/fiber'
import { useRef, type ReactNode } from 'react'
import * as THREE from 'three'

import { useTheme } from '../lib/theme'

/**
 * A lit sculpture rather than a diagram: a glass shell around a chrome core,
 * three metal orbits and a little dust. Reflections come from lightformers, so
 * nothing is fetched at runtime.
 */

function Orbits({ accent, accent2 }: { accent: string; accent2: string }) {
  const group = useRef<THREE.Group>(null)

  useFrame(({ clock }) => {
    if (!group.current) return
    const t = clock.elapsedTime
    group.current.rotation.y = t * 0.26
    group.current.rotation.x = Math.sin(t * 0.3) * 0.14
  })

  return (
    <group ref={group}>
      {[
        { radius: 2.05, tube: 0.012, tilt: [1.32, 0.2, 0.15], color: '#c9cdd8', metalness: 1, roughness: 0.22 },
        { radius: 2.42, tube: 0.009, tilt: [1.12, -0.5, -0.28], color: accent, metalness: 0.6, roughness: 0.3 },
        { radius: 2.78, tube: 0.006, tilt: [1.5, 0.35, 0.5], color: '#7f8694', metalness: 1, roughness: 0.35 },
      ].map((ring) => (
        <mesh key={ring.radius} rotation={ring.tilt as unknown as [number, number, number]}>
          <torusGeometry args={[ring.radius, ring.tube, 12, 220]} />
          <meshStandardMaterial
            color={ring.color}
            metalness={ring.metalness}
            roughness={ring.roughness}
            emissive={ring.color === accent ? accent : accent2 === ring.color ? accent2 : '#000000'}
            emissiveIntensity={ring.color === accent ? 1.6 : 0}
            toneMapped={false}
          />
        </mesh>
      ))}
    </group>
  )
}

function Sculpture({ accent, glow }: { accent: string; glow: string }) {
  const core = useRef<THREE.Mesh>(null)
  const inner = useRef<THREE.Mesh>(null)

  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    if (core.current) {
      core.current.rotation.y = t * 0.3
      core.current.rotation.x = Math.sin(t * 0.36) * 0.16
      core.current.position.y = Math.sin(t * 0.55) * 0.07
      // A slow breath, so the glass reads as living even at a glance.
      core.current.scale.setScalar(1 + Math.sin(t * 0.8) * 0.014)
    }
    if (inner.current) {
      inner.current.rotation.y = -t * 0.62
      inner.current.rotation.x = Math.sin(t * 0.42) * 0.2
      inner.current.rotation.z = t * 0.3
    }
  })

  return (
    <group position={[0, 0.05, 0]}>
      {/* glass shell */}
      <mesh ref={core}>
        <sphereGeometry args={[1.42, 96, 96]} />
        <meshPhysicalMaterial
          color="#e9e6ff"
          transmission={0.98}
          thickness={1.6}
          ior={1.36}
          roughness={0.06}
          metalness={0}
          clearcoat={1}
          clearcoatRoughness={0.06}
          envMapIntensity={1.6}
          attenuationColor={accent}
          attenuationDistance={4.5}
        />
      </mesh>

      {/* chrome core */}
      <mesh ref={inner}>
        <icosahedronGeometry args={[0.62, 1]} />
        <meshStandardMaterial color="#e7e9f2" metalness={1} roughness={0.14} envMapIntensity={2.2} />
      </mesh>

      {/* light at the centre */}
      <pointLight position={[0, 0, 0]} color={glow} intensity={9} distance={5} />
      <mesh>
        <sphereGeometry args={[0.12, 24, 24]} />
        <meshBasicMaterial color={glow} toneMapped={false} />
      </mesh>

      {/* floating satellites */}
      {[
        { pos: [2.35, 1.15, 0.4], size: 0.15 },
        { pos: [-2.5, -0.85, -0.2], size: 0.11 },
        { pos: [1.75, -1.7, 0.9], size: 0.075 },
      ].map((satellite, i) => (
        <Float key={i} speed={1.2 + i * 0.25} rotationIntensity={0.5} floatIntensity={1.1}>
          <mesh position={satellite.pos as unknown as [number, number, number]}>
            <sphereGeometry args={[satellite.size, 32, 32]} />
            <meshStandardMaterial color="#dfe2ea" metalness={1} roughness={0.18} envMapIntensity={2} />
          </mesh>
        </Float>
      ))}
    </group>
  )
}

/**
 * Pointer parallax on the sculpture itself rather than the camera: moving the
 * camera here would fight OrbitControls and freeze the auto-rotation.
 */
function PointerDrift({ children }: { children: ReactNode }) {
  const group = useRef<THREE.Group>(null)

  useFrame(({ pointer }, delta) => {
    if (!group.current) return
    const k = Math.min(1, delta * 3.5)
    group.current.rotation.y += (pointer.x * 0.22 - group.current.rotation.y) * k
    group.current.rotation.x += (-pointer.y * 0.14 - group.current.rotation.x) * k
  })

  return <group ref={group}>{children}</group>
}

export default function HeroScene({ active = true }: { active?: boolean }) {
  const { theme, options } = useTheme()
  const palette = options.find((option) => option.id === theme) ?? options[0]
  const { accent, accent2, glow } = palette

  return (
    <Canvas
      dpr={[1, 1.75]}
      frameloop={active ? 'always' : 'never'}
      camera={{ position: [0, 0.55, 6.5], fov: 38 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      style={{ touchAction: 'pan-y' }}
    >
      <ambientLight intensity={0.35} />
      <directionalLight position={[5, 6, 5]} intensity={2.1} color="#ffffff" />
      <pointLight position={[-4.2, 2.4, -1.5]} intensity={34} distance={14} color={accent} />
      <pointLight position={[4, -1.4, 3]} intensity={26} distance={14} color={accent2} />

      <Environment resolution={256}>
        <Lightformer form="rect" intensity={3} color={accent} position={[-4, 3, -3]} scale={[7, 7, 1]} />
        <Lightformer form="rect" intensity={2.4} color={accent2} position={[5, 1, -2]} scale={[6, 6, 1]} />
        <Lightformer form="circle" intensity={4} color="#ffffff" position={[0, 5, 2]} scale={[5, 5, 1]} />
        <Lightformer form="rect" intensity={1.1} color="#5b5f70" position={[0, -5, 1]} scale={[10, 4, 1]} />
      </Environment>

      <PointerDrift>
        <Sculpture accent={accent} glow={glow} />
        <Orbits accent={accent} accent2={accent2} />
      </PointerDrift>

      <Sparkles count={64} scale={[7.5, 6, 5]} size={2} speed={0.55} opacity={0.55} color={glow} />

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.05, 0]}>
        <ringGeometry args={[1.5, 2.9, 96]} />
        <meshBasicMaterial color={accent} transparent opacity={0.05} side={THREE.DoubleSide} depthWrite={false} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.04, 0]}>
        <ringGeometry args={[2.55, 2.565, 96]} />
        <meshBasicMaterial color={accent} transparent opacity={0.5} side={THREE.DoubleSide} />
      </mesh>

      <OrbitControls
        makeDefault
        enableZoom={false}
        enablePan={false}
        rotateSpeed={0.5}
        enableDamping
        dampingFactor={0.07}
        minPolarAngle={1.1}
        maxPolarAngle={1.52}
        minAzimuthAngle={-0.9}
        maxAzimuthAngle={0.9}
        autoRotate
        autoRotateSpeed={0.9}
        target={[0, 0.05, 0]}
      />
    </Canvas>
  )
}
