"use client"

import { useEffect, useRef, useState } from "react"

// Pages count is the exact live number from Property Mesh, refreshed
// hourly by /api/property-mesh-pages. The fallback is the count read
// from the public sitemap on 2026-12-31.
const FALLBACK_PAGES = 3228
const FALLBACK_AREAS = 69

function CountUp({ target, start }) {
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!start) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setValue(target)
      return
    }
    let raf
    const t0 = performance.now()
    const tick = (now) => {
      const p = Math.min((now - t0) / 1600, 1)
      setValue(Math.round(target * (1 - Math.pow(1 - p, 3))))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [start, target])

  return <>{value.toLocaleString("en-US")}</>
}

export default function StatsStrip() {
  const ref = useRef(null)
  const [seen, setSeen] = useState(false)
  const [pages, setPages] = useState(FALLBACK_PAGES)
  const [areas, setAreas] = useState(FALLBACK_AREAS)

  useEffect(() => {
    fetch("/api/property-mesh-pages")
      .then((r) => r.json())
      .then((d) => {
        if (Number.isInteger(d.pages) && d.pages > 0) setPages(d.pages)
        if (Number.isInteger(d.areas) && d.areas > 0) setAreas(d.areas)
      })
      .catch(() => {})
  }, [])

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true)
          obs.disconnect()
        }
      },
      { threshold: 0.35 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  const stats = [
    { value: pages, label: "landing pages live at Property Mesh" },
    { value: areas, label: "cities and areas covered at Property Mesh" },
    { value: 7, label: "cloud data pipelines built" },
    { value: 6, label: "web apps live" },
  ]

  return (
    <section aria-label="At a glance" className="px-6 pt-12">
      <div className="container mx-auto">
        <dl
          ref={ref}
          className="grid grid-cols-2 md:grid-cols-4 gap-px w-full rounded-lg overflow-hidden border border-line bg-line"
        >
          {stats.map(({ value, label }) => (
            <div key={label} className="bg-surface p-5 flex flex-col-reverse">
              <dt className="text-xs text-ink-muted mt-1">{label}</dt>
              <dd className="font-display text-2xl font-bold text-ink">
                <CountUp target={value} start={seen} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
