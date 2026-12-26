"use client"

import { useEffect, useRef } from "react"

// Faizy's two tracks orbiting one core. Move the cursor close and the
// nodes scatter away from it (tickle), then spring back into orbit.
const NODES = [
  { label: "React", color: "#58C4DC", ring: 0.62, angle: -0.4, speed: 0.25 },
  { label: "Node", color: "#3ECF8E", ring: 0.62, angle: 1.7, speed: 0.25 },
  { label: "MongoDB", color: "#3ECF8E", ring: 0.62, angle: 3.8, speed: 0.25 },
  { label: "Snowflake", color: "#A78BFA", ring: 0.95, angle: 0.6, speed: -0.16 },
  { label: "Kafka", color: "#E8B85C", ring: 0.95, angle: 2.7, speed: -0.16 },
  { label: "Airflow", color: "#58C4DC", ring: 0.95, angle: 4.8, speed: -0.16 },
]

export default function HeroOrbit() {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext("2d")
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    let w = 0, h = 0, raf, t = 0
    const mouse = { x: -9999, y: -9999 }
    const nodes = NODES.map((n) => ({ ...n, x: 0, y: 0, vx: 0, vy: 0 }))

    const resize = () => {
      const r = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = r.width; h = r.height
      canvas.width = w * dpr; canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    window.addEventListener("resize", resize)

    const move = (e) => {
      const r = canvas.getBoundingClientRect()
      const p = e.touches ? e.touches[0] : e
      mouse.x = p.clientX - r.left; mouse.y = p.clientY - r.top
    }
    const leave = () => { mouse.x = -9999; mouse.y = -9999 }
    canvas.addEventListener("pointermove", move)
    canvas.addEventListener("pointerleave", leave)

    const draw = () => {
      t += reduced ? 0 : 0.016
      ctx.clearRect(0, 0, w, h)
      const cx = w / 2, cy = h / 2, R = Math.min(w, h) / 2 - 34

      for (const ring of [0.62, 0.95]) {
        ctx.beginPath()
        ctx.ellipse(cx, cy, R * ring, R * ring * 0.82, 0, 0, Math.PI * 2)
        ctx.strokeStyle = "rgba(88,196,220,0.16)"
        ctx.stroke()
      }

      for (const n of nodes) {
        const a = n.angle + t * n.speed
        const hx = cx + Math.cos(a) * R * n.ring
        const hy = cy + Math.sin(a) * R * n.ring * 0.82
        if (!n.x) { n.x = hx; n.y = hy }
        // spring home + tickle: flee the cursor when it comes close
        n.vx += (hx - n.x) * 0.045; n.vy += (hy - n.y) * 0.045
        const dx = n.x - mouse.x, dy = n.y - mouse.y, d = Math.hypot(dx, dy)
        if (d < 95 && d > 0.01) {
          const f = ((95 - d) / 95) * 2.6
          n.vx += (dx / d) * f; n.vy += (dy / d) * f
        }
        n.vx *= 0.86; n.vy *= 0.86
        n.x += n.vx; n.y += n.vy

        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(n.x, n.y)
        ctx.strokeStyle = "rgba(167,174,188,0.14)"; ctx.stroke()
        ctx.beginPath(); ctx.arc(n.x, n.y, 5, 0, Math.PI * 2)
        ctx.fillStyle = n.color; ctx.fill()
        ctx.font = "600 11px ui-monospace, monospace"
        ctx.textAlign = "center"
        ctx.fillStyle = "rgba(228,231,236,0.85)"
        ctx.fillText(n.label, n.x, n.y - 12)
      }

      const pulse = reduced ? 0 : Math.sin(t * 2) * 2
      ctx.beginPath(); ctx.arc(cx, cy, 30 + pulse, 0, Math.PI * 2)
      ctx.fillStyle = "rgba(232,184,92,0.10)"; ctx.fill()
      ctx.beginPath(); ctx.arc(cx, cy, 7, 0, Math.PI * 2)
      ctx.fillStyle = "#E8B85C"; ctx.fill()
      ctx.font = "700 12px ui-monospace, monospace"
      ctx.textAlign = "center"; ctx.fillStyle = "#E4E7EC"
      ctx.fillText("faizan.dev", cx, cy + 52)

      if (!reduced) raf = requestAnimationFrame(draw)
    }
    draw()
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener("resize", resize)
      canvas.removeEventListener("pointermove", move)
      canvas.removeEventListener("pointerleave", leave)
    }
  }, [])

  return (
    <div className="relative rounded-xl border border-line bg-surface/40 overflow-hidden">
      <canvas
        ref={ref}
        aria-label="Interactive orbit of React, Node, MongoDB, Snowflake, Kafka and Airflow around faizan.dev. Move your cursor over it and the nodes scatter."
        className="block w-full h-72 lg:h-[26rem] cursor-crosshair touch-none"
      />
      <p className="absolute bottom-3 left-0 right-0 text-center font-display text-[11px] text-ink-muted pointer-events-none">
        move your cursor here — tickle the stack
      </p>
    </div>
  )
}
