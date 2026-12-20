"use client"

import { Github, Linkedin, Mail, Briefcase, ChevronRight, TerminalSquare } from "lucide-react"

const QUICK_LINKS = ["about", "experience", "projects", "skills", "certifications", "contact"]
const SERVICES = ["Full-stack web apps", "Cloud data pipelines", "ETL & data warehousing", "AI-powered SaaS"]

export default function Footer() {
  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <footer className="bg-surface border-t border-line text-ink-muted py-14 px-6">
      <div className="container mx-auto">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-9 h-9 rounded-lg bg-surface-2 border border-line flex items-center justify-center">
                <TerminalSquare className="w-4.5 h-4.5 text-amber" />
              </span>
              <div>
                <h3 className="font-display font-bold text-ink text-lg">Muhammad Faizan</h3>
                <p className="text-xs text-ink-muted">Full-Stack &amp; Cloud Data Engineer</p>
              </div>
            </div>
            <p className="max-w-md leading-relaxed mb-6 text-sm">
              Building web apps with React and Node.js, and cloud data pipelines with Snowflake,
              Kafka and Airflow — from Karachi, for anywhere.
            </p>
            <div className="flex gap-3">
              {[
                { icon: Github, href: "https://github.com/Faizan-zia340", label: "GitHub" },
                { icon: Linkedin, href: "https://www.linkedin.com/in/muhammadfaizan-zia/", label: "LinkedIn" },
                { icon: Briefcase, href: "https://www.fiverr.com/faizy_sheikh340", label: "Fiverr" },
            { icon: Mail, href: "mailto:ziafaizan340@gmail.com", label: "Email" },
              ].map(({ icon: Icon, href, label }, i) => (
                <a
                  key={i}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-10 h-10 rounded-lg bg-surface-2 border border-line flex items-center justify-center hover:border-amber/50 hover:text-amber transition-colors"
                >
                  <Icon className="w-4.5 h-4.5" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold text-ink mb-4">Quick links</h4>
            <div className="space-y-2">
              {QUICK_LINKS.map((id) => (
                <button
                  key={id}
                  onClick={() => scrollToSection(id)}
                  className="flex items-center gap-1 capitalize hover:text-amber transition-colors group text-sm"
                >
                  <ChevronRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity -ml-4 group-hover:ml-0" />
                  {id}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold text-ink mb-4">Focus areas</h4>
            <div className="space-y-2 text-sm">
              {SERVICES.map((service) => (
                <p key={service}>{service}</p>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-line mt-10 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
          <p>&copy; {new Date().getFullYear()} Muhammad Faizan. Built with Next.js & Tailwind CSS.</p>
        </div>
      </div>
    </footer>
  )
}
