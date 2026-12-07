"use client"

import { useRef, useMemo } from "react"
import { Canvas, useFrame } from "@react-three/fiber"

// Four nodes = M-E-R-N. Colors tie directly to the stack:
// green nodes = MongoDB/Node, cyan = React, amber = Express.
const NODE_DEFS = [
  { pos: [-1.6, 0.9, 0], color: "#3ECF8E" },  // MongoDB
  { pos: [1.5, 0.6, -0.6], color: "#E8B85C" }, // Express
  { pos: [0.2, -1.1, 0.4], color: "#58C4DC" }, // React
  { pos: [-0.6, -0.2, -0.9], color: "#3ECF8E" }, // Node
]

const EDGES = [
  [0, 1], [1, 2], [2, 3], [3, 0], [0, 2],
]

function Node({ position, color }) {
  const ref = useRef()
  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    if (ref.current) {
      ref.current.scale.setScalar(1 + Math.sin(t * 1.6 + position[0]) * 0.08)
    }
  })
  return (
    <mesh ref={ref} position={position}>
      <sphereGeometry args={[0.11, 24, 24]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={0.9}
        toneMapped={false}
      />
    </mesh>
  )
}

function Edge({ from, to }) {
  const ref = useRef()
  const points = useMemo(() => [from, to], [from, to])
  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    if (ref.current) {
      ref.current.material.opacity = 0.25 + Math.sin(t * 1.2) * 0.1
    }
  })
  return (
    <line ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={2}
          array={new Float32Array([...from, ...to])}
          itemSize={3}
        />
      </bufferGeometry>
      <lineBasicMaterial color="#58C4DC" transparent opacity={0.3} />
    </line>
  )
}

function Rig() {
  const group = useRef()
  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    if (group.current) {
      group.current.rotation.y = t * 0.18
      group.current.rotation.x = Math.sin(t * 0.3) * 0.15
    }
  })
  return (
    <group ref={group}>
      {NODE_DEFS.map((n, i) => (
        <Node key={i} position={n.pos} color={n.color} />
      ))}
      {EDGES.map(([a, b], i) => (
        <Edge key={i} from={NODE_DEFS[a].pos} to={NODE_DEFS[b].pos} />
      ))}
    </group>
  )
}

/**
 * Small, low-poly ambient 3D accent: a rotating node graph representing
 * the four connected layers of the stack. Intentionally minimal —
 * decorative accent, not a centerpiece, so it stays light to load.
 */
export default function StackNetwork({ className = "" }) {
  return (
    <div className={className} aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 4], fov: 45 }}
        dpr={[1, 1.5]}
        gl={{ alpha: true, antialias: true }}
      >
        <ambientLight intensity={0.6} />
        <pointLight position={[2, 2, 2]} intensity={40} color="#58C4DC" />
        <Rig />
      </Canvas>
    </div>
  )
}
