"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"
import { MapPin, Briefcase, GraduationCap, ArrowRight } from "lucide-react"

const TRACKS = {
  web: {
    label: "MERN track",
    headline: ["I ship web apps", "people actually use."],
    copy: "Full-stack at Property Mesh by day, finishing a Computer Science degree at FUUAST alongside it. Things that work end to end, not just demo well.",
    lit: ["pages", "cities", "apps"],
  },
  data: {
    label: "Data track",
    headline: ["I move data until", "it tells the truth."],
    copy: "Cloud pipelines on AWS with Kafka, Airflow and Snowflake, built to catch bad rows before they reach the warehouse. Same rule as the web work: proof over promises.",
    lit: ["pages", "pipelines"],
  },
}

const STATS = [
  { id: "pages", value: "3,500+", label: "landing pages live at Property Mesh" },
  { id: "cities", value: "45", label: "cities covered" },
  { id: "pipelines", value: "7", label: "cloud data pipelines built" },
  { id: "apps", value: "4", label: "web apps live" },
]

export default function IntroCard() {
  const [track, setTrack] = useState("web")
  const active = TRACKS[track]

  return (
    <section aria-label="Introduction" className="px-6 pt-20 pb-4 relative overflow-hidden">
      <div className="container mx-auto relative">
        {/* ghost word behind everything, no box anywhere */}
        <span
          aria-hidden="true"
          className="pointer-events-none select-none absolute -top-10 left-0 font-display font-bold uppercase leading-none text-[22vw] lg:text-[13rem] text-transparent"
          style={{ WebkitTextStroke: "1px hsl(220 18% 20% / 0.55)" }}
        >
          {track === "web" ? "Ship" : "Truth"}
        </span>

        <div className="relative grid lg:grid-cols-[1fr_auto] gap-14 items-center pt-16 lg:pt-24">
          <div>
            <p className="font-display text-amber text-sm tracking-[0.3em] uppercase mb-5">
              Full-Stack &amp; Cloud Data Engineer
            </p>

            <div className="min-h-[7.5rem] sm:min-h-[9rem]">
              <AnimatePresence mode="wait">
                <motion.h2
                  key={track}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.35 }}
                  className="font-display font-bold text-ink leading-[1.05] text-4xl sm:text-6xl"
                >
                  {active.headline[0]}
                  <br />
                  <span className="text-amber">{active.headline[1]}</span>
                </motion.h2>
              </AnimatePresence>
            </div>

            <AnimatePresence mode="wait">
              <motion.p
                key={track}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="mt-5 max-w-xl text-base text-ink-muted leading-relaxed"
              >
                {active.copy}
              </motion.p>
            </AnimatePresence>

            <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-xs text-ink-muted">
              <span className="flex items-center gap-1.5">
                <Briefcase className="w-3.5 h-3.5 text-amber" /> Full-Stack Developer, Property Mesh
              </span>
              <span className="flex items-center gap-1.5">
                <GraduationCap className="w-3.5 h-3.5 text-amber" /> BS Computer Science, FUUAST
              </span>
              <span className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-amber" /> Karachi, Pakistan
              </span>
            </div>

            {/* the switch: two tracks converge, visitor throws the lever */}
            <div className="mt-10 flex items-center gap-4">
              <span className="font-display text-xs tracking-[0.25em] uppercase text-ink-muted">
                Switch track
              </span>
              <div className="relative flex rounded-full border border-line p-1" role="tablist" aria-label="Choose track">
                {Object.entries(TRACKS).map(([id, t]) => (
                  <button
                    key={id}
                    role="tab"
                    aria-selected={track === id}
                    onClick={() => setTrack(id)}
                    className={`relative z-10 rounded-full px-5 py-2 font-display text-sm transition-colors ${
                      track === id ? "text-void" : "text-ink-muted hover:text-ink"
                    }`}
                  >
                    {track === id && (
                      <motion.span
                        layoutId="track-lever"
                        className="absolute inset-0 rounded-full bg-amber -z-10"
                        transition={{ type: "spring", stiffness: 400, damping: 32 }}
                      />
                    )}
                    {t.label}
                  </button>
                ))}
              </div>
              <ArrowRight className="w-4 h-4 text-amber hidden sm:block" aria-hidden="true" />
            </div>
          </div>

          {/* arch portrait with a slowly turning ring of words */}
          <div className="relative mx-auto lg:mx-0 w-64 sm:w-72 shrink-0">
            <svg
              viewBox="0 0 200 200"
              aria-hidden="true"
              className="absolute -top-10 -right-10 w-36 h-36 animate-spin motion-reduce:animate-none z-10"
              style={{ animationDuration: "18s" }}
            >
              <defs>
                <path id="ring" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
              </defs>
              <text className="fill-amber font-display uppercase" fontSize="13.5" letterSpacing="3.5">
                <textPath href="#ring">Full-Stack · Cloud Data · Karachi · </textPath>
              </text>
            </svg>
            <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-t-full border border-amber/40" aria-hidden="true" />
            <div className="relative aspect-[3/4] overflow-hidden rounded-t-full">
              <Image
                src="/images/profile.jpg"
                alt="Muhammad Faizan"
                fill
                sizes="(max-width: 640px) 256px, 288px"
                className="object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-void/70 via-transparent to-transparent" />
            </div>
          </div>
        </div>

        {/* proof as mileposts on one line, lit by the chosen track */}
        <dl className="relative mt-20 grid grid-cols-2 md:grid-cols-4 gap-y-10">
          <span aria-hidden="true" className="absolute left-0 right-0 top-2 h-px bg-line hidden md:block" />
          {STATS.map(({ id, value, label }) => {
            const lit = active.lit.includes(id)
            return (
              <div key={id} className="relative pr-6">
                <span
                  aria-hidden="true"
                  className={`hidden md:block absolute left-0 top-2 -translate-y-1/2 w-2.5 h-2.5 rounded-full transition-all duration-500 ${
                    lit ? "bg-amber shadow-[0_0_16px_hsl(38_72%_64%/0.8)]" : "bg-line"
                  }`}
                />
                <dd
                  className={`font-display font-bold text-4xl sm:text-5xl pt-6 transition-colors duration-500 ${
                    lit ? "text-ink" : "text-ink-muted/40"
                  }`}
                >
                  {value}
                </dd>
                <dt
                  className={`mt-2 text-xs leading-relaxed max-w-[11rem] transition-colors duration-500 ${
                    lit ? "text-ink-muted" : "text-ink-muted/40"
                  }`}
                >
                  {label}
                </dt>
              </div>
            )
          })}
        </dl>
      </div>
    </section>
  )
}
