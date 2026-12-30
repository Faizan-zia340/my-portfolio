"use client"

import { useRef, useMemo } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import { OrbitControls, Html, Line } from "@react-three/drei"
import * as THREE from "three"

/**
 * nodes: [{ id, label, color, position: [x,y,z] }]
 * edges: [[fromId, toId]]
 */

function FlowNode({ label, color, position }) {
  const meshRef = useRef()
  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    if (meshRef.current) {
      meshRef.current.position.y = position[1] + Math.sin(t * 1.3 + position[0]) * 0.06
    }
  })

  return (
    <group ref={meshRef} position={position}>
      <mesh>
        <boxGeometry args={[0.9, 0.42, 0.18]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.35} toneMapped={false} />
      </mesh>
      <Html center distanceFactor={13} style={{ pointerEvents: "none" }} zIndexRange={[10, 0]}>
        <div
          style={{
            fontFamily: "var(--font-mono), monospace",
            fontSize: "11px",
            fontWeight: 600,
            color: "#E8ECF1",
            background: "rgba(10, 14, 20, 0.88)",
            border: "1px solid rgba(232, 236, 241, 0.15)",
            borderRadius: "4px",
            whiteSpace: "nowrap",
            textAlign: "center",
            padding: "2px 7px",
          }}
        >
          {label}
        </div>
      </Html>
    </group>
  )
}

function FlowEdge({ from, to, color }) {
  const points = useMemo(
    () => [new THREE.Vector3(...from), new THREE.Vector3(...to)],
    [from, to]
  )
  const particleRef = useRef()

  useFrame((state) => {
    const t = (state.clock.getElapsedTime() * 0.35) % 1
    if (particleRef.current) {
      particleRef.current.position.lerpVectors(points[0], points[1], t)
    }
  })

  return (
    <>
      <Line points={points} color="#3A4459" lineWidth={1.5} transparent opacity={0.6} />
      <mesh ref={particleRef}>
        <sphereGeometry args={[0.05, 12, 12]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1.2} toneMapped={false} />
      </mesh>
    </>
  )
}

function Scene({ nodes, edges, target }) {
  const reduceMotion =
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches
  const nodeMap = useMemo(() => Object.fromEntries(nodes.map((n) => [n.id, n])), [nodes])

  return (
    <>
      <ambientLight intensity={0.7} />
      <pointLight position={[target[0] + 3, target[1] + 3, target[2] + 3]} intensity={30} color="#58C4DC" />
      <pointLight position={[target[0] - 3, target[1] - 2, target[2] + 2]} intensity={20} color="#3ECF8E" />

      {edges.map(([fromId, toId], i) => (
        <FlowEdge
          key={i}
          from={nodeMap[fromId].position}
          to={nodeMap[toId].position}
          color={nodeMap[toId].color}
        />
      ))}

      {nodes.map((n) => (
        <FlowNode key={n.id} label={n.label} color={n.color} position={n.position} />
      ))}

      <OrbitControls
        target={target}
        enableZoom={true}
        enablePan={false}
        minDistance={3}
        maxDistance={16}
        autoRotate={false}
      />
    </>
  )
}

export default function FlowDiagram3D({ nodes: rawNodes, edges, className = "" }) {
  // Spread nodes out so labels do not sit on top of each other.
  const nodes = rawNodes.map((n) => ({
    ...n,
    position: [n.position[0] * 1.18, n.position[1] * 1.35, n.position[2]],
  }))
  // Auto-frame the camera on the diagram's actual bounding box so every
  // project's flow (whatever its node spread) fills the canvas evenly
  // instead of leaving dead space above or below.
  const { center, distance } = useMemo(() => {
    const sum = nodes.reduce(
      (acc, n) => [acc[0] + n.position[0], acc[1] + n.position[1], acc[2] + n.position[2]],
      [0, 0, 0]
    )
    const c = sum.map((v) => v / nodes.length)
    const radius = Math.max(
      1.5,
      ...nodes.map((n) =>
        Math.hypot(n.position[0] - c[0], n.position[1] - c[1], n.position[2] - c[2])
      )
    )
    return { center: c, distance: radius * 1.9 + 2.6 }
  }, [nodes])

  const camPos = [center[0], center[1] + distance * 0.15, center[2] + distance]

  return (
    <div className={className}>
      <Canvas
        camera={{ position: camPos, fov: 42 }}
        onCreated={({ camera }) => camera.lookAt(center[0], center[1], center[2])}
        dpr={[1, 1.5]}
      >
        <Scene nodes={nodes} edges={edges} target={center} />
      </Canvas>
    </div>
  )
}
