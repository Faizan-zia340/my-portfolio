"use client"

import { useState, useEffect } from "react"
import { ArrowUp } from "lucide-react"
import Header from "@/components/header"
import Hero from "@/components/hero"
import IntroCard from "@/components/intro-card"
import StatsStrip from "@/components/stats-strip"
import About from "@/components/about"
import Experience from "@/components/experience"
import Projects from "@/components/projects"
import Skills from "@/components/skills"
import Certifications from "@/components/certifications"
import Contact from "@/components/contact"
import Footer from "@/components/footer"

function BackToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Back to top"
      className={`fixed bottom-6 right-6 w-12 h-12 rounded-full bg-node text-void flex items-center justify-center shadow-lg shadow-node/20 transition-all duration-300 hover:scale-110 z-50 ${
        visible ? "opacity-100" : "opacity-0 pointer-events-none translate-y-2"
      }`}
    >
      <ArrowUp className="w-5 h-5" />
    </button>
  )
}

export default function Home() {
  return (
    <div className="min-h-screen bg-void">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:bg-amber focus:text-void focus:px-4 focus:py-2 focus:rounded-md font-display text-sm"
      >
        Skip to content
      </a>
      <Header />
      <main id="main-content">
        <Hero />
        <IntroCard />
        <StatsStrip />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Certifications />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </div>
  )
}
