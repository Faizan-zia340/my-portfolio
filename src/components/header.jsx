"use client"

import { useState, useEffect, useRef } from "react"
import { Download, Menu, X, ChevronRight, ChevronDown, TerminalSquare } from "lucide-react"
import { Button } from "@/components/ui/button"

const NAV_ITEMS = [
  { id: "home", label: "home" },
  { id: "about", label: "about" },
  { id: "experience", label: "experience" },
  { id: "projects", label: "projects" },
  { id: "skills", label: "skills" },
  { id: "certifications", label: "certs" },
  { id: "contact", label: "contact" },
]

export default function Header() {
  const [activeSection, setActiveSection] = useState("home")
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [resumeOpen, setResumeOpen] = useState(false)
  const [isHeaderVisible, setIsHeaderVisible] = useState(true)
  const [scrolled, setScrolled] = useState(false)
  const lastScrollY = useRef(0)
  const resumeRef = useRef(null)

  useEffect(() => {
    if (!resumeOpen) return
    const close = () => setResumeOpen(false)
    const onPointerDown = (e) => {
      if (!resumeRef.current?.contains(e.target)) close()
    }
    const onKeyDown = (e) => {
      if (e.key === "Escape") close()
    }
    document.addEventListener("pointerdown", onPointerDown)
    document.addEventListener("keydown", onKeyDown)
    window.addEventListener("scroll", close, { passive: true })
    window.addEventListener("resize", close)
    return () => {
      document.removeEventListener("pointerdown", onPointerDown)
      document.removeEventListener("keydown", onKeyDown)
      window.removeEventListener("scroll", close)
      window.removeEventListener("resize", close)
    }
  }, [resumeOpen])

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY
      if (currentScrollY > lastScrollY.current + 10 && currentScrollY > 120) {
        setIsHeaderVisible(false)
      } else if (currentScrollY < lastScrollY.current - 10) {
        setIsHeaderVisible(true)
      }
      lastScrollY.current = currentScrollY
      setScrolled(currentScrollY > 20)

      const scrollPosition = currentScrollY + 120
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id)
        if (el && scrollPosition >= el.offsetTop && scrollPosition < el.offsetTop + el.offsetHeight) {
          setActiveSection(item.id)
          break
        }
      }
    }
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
    setIsMenuOpen(false)
    setResumeOpen(false)
  }

  return (
    <header
      className={`fixed top-0 z-50 w-full border-b border-line transition-all duration-300 ${
        scrolled ? "bg-void/90 backdrop-blur-xl" : "bg-transparent"
      } ${isHeaderVisible ? "translate-y-0" : "-translate-y-full"}`}
    >
      <div className="container mx-auto px-6 py-4">
        <nav className="flex items-center justify-between">
          <button
            onClick={() => scrollToSection("home")}
            className="flex items-center gap-3 group"
            aria-label="Go to home"
          >
            <span className="w-9 h-9 rounded-lg bg-surface-2 border border-line flex items-center justify-center group-hover:border-amber/60 transition-colors">
              <TerminalSquare className="w-4.5 h-4.5 text-amber" />
            </span>
            <span className="font-display text-sm text-ink">
              faizan<span className="text-amber">.</span>dev
            </span>
          </button>

          <div className="hidden min-[900px]:flex items-center gap-0.5 xl:gap-1 font-display text-xs">
            {NAV_ITEMS.map(({ id, label }) => (
              <button
                key={id}
                onClick={() => scrollToSection(id)}
                className={`px-2 xl:px-3 py-2 rounded-md whitespace-nowrap transition-colors ${
                  activeSection === id
                    ? "text-amber bg-amber/10"
                    : "text-ink-muted hover:text-ink"
                }`}
              >
                {activeSection === id ? "//" : "  "}{label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <div ref={resumeRef} className="relative hidden md:block">
              <Button
                size="sm"
                onClick={() => setResumeOpen((v) => !v)}
                aria-haspopup="menu"
                aria-expanded={resumeOpen}
                className="bg-amber text-void font-display font-semibold hover:bg-amber/90"
              >
                <Download className="w-4 h-4 mr-2" />
                resume
                <ChevronDown className="w-3.5 h-3.5 ml-1" />
              </Button>
              {resumeOpen && (
                  <div role="menu" className="absolute right-0 mt-2 w-52 rounded-lg bg-surface border border-line shadow-xl overflow-hidden font-display text-xs z-50">
                    <a
                      href="/resumes/muhammad-faizan-resume-mern.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setResumeOpen(false)}
                      className="block px-4 py-3 text-ink hover:bg-amber/10 hover:text-amber"
                    >
                      MERN resume
                    </a>
                    <a
                      href="/resumes/muhammad-faizan-resume-cloud-data.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setResumeOpen(false)}
                      className="block px-4 py-3 text-ink hover:bg-amber/10 hover:text-amber"
                    >
                      Cloud Data resume
                    </a>
                  </div>
              )}
            </div>
            <button
              onClick={() => setIsMenuOpen((v) => !v)}
              className="min-[900px]:hidden text-ink-muted hover:text-ink p-2"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </nav>

        {isMenuOpen && (
          <div className="min-[900px]:hidden mt-4 p-4 rounded-lg bg-surface border border-line font-display text-sm">
            <div className="flex flex-col">
              {NAV_ITEMS.map(({ id, label }) => (
                <button
                  key={id}
                  onClick={() => scrollToSection(id)}
                  className={`text-left py-2.5 px-2 rounded-md flex items-center justify-between ${
                    activeSection === id ? "text-amber" : "text-ink-muted hover:text-ink"
                  }`}
                >
                  {label}
                  {activeSection === id && <ChevronRight className="w-4 h-4" />}
                </button>
              ))}
              <a
                href="/resumes/muhammad-faizan-resume-mern.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 flex items-center justify-center gap-2 bg-amber text-void py-2.5 rounded-md font-semibold"
              >
                <Download className="w-4 h-4" /> MERN resume
              </a>
              <a
                href="/resumes/muhammad-faizan-resume-cloud-data.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 flex items-center justify-center gap-2 bg-surface-2 border border-line text-ink py-2.5 rounded-md font-semibold"
              >
                <Download className="w-4 h-4" /> Cloud Data resume
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
