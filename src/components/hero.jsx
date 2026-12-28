"use client"

import { useState, useEffect, useRef } from "react"
import { motion } from "framer-motion"
import { ArrowRight, ArrowUpRight, MapPin, Globe, Cloud } from "lucide-react"
import { Button } from "@/components/ui/button"
import HeroOrbit from "@/components/hero-orbit"
import SocialIcons from "@/components/social-icons"

const ROLES = [
  "MERN Stack Developer",
  "Cloud Data Engineer",
  "React, Node, Snowflake, Kafka, Airflow",
]

const MERN_LETTERS = [
  { letter: "M", color: "text-node" },
  { letter: "E", color: "text-amber" },
  { letter: "R", color: "text-react" },
  { letter: "N", color: "text-node" },
]

const CDE_LETTERS = [
  { letter: "C", color: "text-react" },
  { letter: "D", color: "text-amber" },
  { letter: "E", color: "text-node" },
]

function useTypewriter(words, speed = 55, pause = 1500) {
  const [text, setText] = useState("")
  const [wordIndex, setWordIndex] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = words[wordIndex % words.length]
    let timeout

    if (!deleting && text === current) {
      timeout = setTimeout(() => setDeleting(true), pause)
    } else if (deleting && text === "") {
      setDeleting(false)
      setWordIndex((i) => i + 1)
    } else {
      timeout = setTimeout(() => {
        setText((t) =>
          deleting ? current.slice(0, t.length - 1) : current.slice(0, t.length + 1)
        )
      }, deleting ? speed / 2 : speed)
    }
    return () => clearTimeout(timeout)
  }, [text, deleting, wordIndex, words, speed, pause])

  return text
}

// Name letters scatter gently from the pointer and spring back.
function ParticleName() {
  const ref = useRef(null)
  const move = (e) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    ref.current?.querySelectorAll("[data-letter]").forEach((s) => {
      const r = s.getBoundingClientRect()
      const dx = r.left + r.width / 2 - e.clientX
      const dy = r.top + r.height / 2 - e.clientY
      const d = Math.hypot(dx, dy)
      if (d < 110 && d > 0) {
        const f = ((110 - d) / 110) * 20
        s.style.transform = `translate(${(dx / d) * f}px, ${(dy / d) * f}px)`
        s.style.color = "#E8B85C"
      } else {
        s.style.transform = ""
        s.style.color = ""
      }
    })
  }
  const reset = () =>
    ref.current?.querySelectorAll("[data-letter]").forEach((s) => {
      s.style.transform = ""
      s.style.color = ""
    })
  const line = (word) => (
    <span className="block text-4xl sm:text-5xl lg:text-6xl text-ink" aria-hidden="true">
      {word.split("").map((ch, i) => (
        <span
          key={i}
          data-letter
          className="inline-block transition-[transform,color] duration-500 ease-out will-change-transform"
        >
          {ch}
        </span>
      ))}
    </span>
  )
  return (
    <span ref={ref} onPointerMove={move} onPointerLeave={reset} className="block cursor-default select-none">
      <span className="sr-only">MUHAMMAD FAIZAN</span>
      {line("MUHAMMAD")}
      {line("FAIZAN")}
    </span>
  )
}

export default function Hero() {
  const typed = useTypewriter(ROLES)

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section id="home" className="relative pt-32 pb-20 px-6 min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0 grid-backdrop -z-10" />
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-2 text-amber font-display text-xs mb-10 justify-center lg:justify-start"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-amber" />
          </span>
          available for opportunities
        </motion.div>

        {/* Signature element: name breaking a rule, MERN on one side, CDE on the other */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-10"
        >
          <div className="hidden md:flex items-center gap-6">
            <span className="flex-1 h-px bg-line" />
            <span className="flex items-center gap-1 shrink-0 font-display text-sm font-bold tracking-widest">
              {MERN_LETTERS.map(({ letter, color }, i) => (
                <span key={i} className={color}>
                  {letter}
                </span>
              ))}
            </span>
            <span className="flex-1 h-px bg-line" />
          </div>

          <h1 className="font-display font-bold text-center leading-[1.05] my-6 text-balance">
            <ParticleName />
          </h1>

          <div className="hidden md:flex items-center gap-6">
            <span className="flex-1 h-px bg-line" />
            <span className="flex items-center gap-2 font-display text-xs text-ink-muted shrink-0">
              <Cloud className="w-4 h-4 text-react" />
              <span className="flex items-center gap-1 font-bold tracking-widest text-sm">
                {CDE_LETTERS.map(({ letter, color }, i) => (
                  <span key={i} className={color}>
                    {letter}
                  </span>
                ))}
              </span>
            </span>
            <span className="flex-1 h-px bg-line" />
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-10 lg:gap-12 items-center">
        <div>
        {/* Terminal-style rotating role line */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="max-w-xl mx-auto lg:mx-0 mb-8"
        >
          <div className="rounded-lg border border-line bg-surface/80 backdrop-blur px-4 py-3 font-display text-sm">
            <div className="flex items-center gap-1.5 mb-2 opacity-60">
              <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
            </div>
            <p className="text-ink-muted">
              <span className="text-amber">faizan@dev</span>:<span className="text-react">~</span>${" "}
              <span className="text-ink caret">{typed}</span>
            </p>
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.35 }}
          className="text-lg text-ink-muted leading-relaxed max-w-2xl mx-auto lg:mx-0 text-center lg:text-left mb-8"
        >
          Computer Science student building across two tracks — full-stack web apps with React,
          Node.js and MongoDB, and cloud data pipelines with Snowflake, Kafka and Airflow.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex flex-wrap items-center justify-center lg:justify-start gap-6 text-sm mb-10"
        >
          <div className="flex items-center gap-2 text-ink-muted">
            <MapPin className="w-4 h-4" />
            Karachi, Pakistan
          </div>
          <div className="flex items-center gap-2 text-ink-muted">
            <Globe className="w-4 h-4" />
            Remote available
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.45 }}
          className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-10"
        >
          <Button
            size="lg"
            className="bg-amber text-void font-display font-semibold px-8 hover:bg-amber/90 group"
            onClick={() => scrollToSection("contact")}
          >
            Get in touch
            <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="border-line text-ink hover:bg-surface font-display px-8 group"
            onClick={() => scrollToSection("projects")}
          >
            View my work
            <ArrowUpRight className="w-4 h-4 ml-2 group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.55 }}
          className="flex items-center justify-center lg:justify-start"
        >
          <SocialIcons />
        </motion.div>
        </div>
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.35 }}
        >
          <HeroOrbit />
        </motion.div>
        </div>
      </div>
    </section>
  )
}
