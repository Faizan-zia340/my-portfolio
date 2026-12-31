"use client"

import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Code2, GraduationCap, Award, Check, TrendingUp, Users, Calendar, MapPin, Cloud, Briefcase, Link } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const TIMELINE = [
  {
    title: "Full-Stack Developer",
    tab: "Property Mesh",
    company: "Property Mesh — Canadian real estate platform",
    icon: Briefcase,
    period: "Feb 2026 – Present",
    location: "Remote",
    current: true,
    description:
      "CMS management, redirects, landing pages and technical SEO for a Canadian real estate platform.",
    technologies: ["CMS", "301 redirects", "Technical SEO", "Replit"],
    achievements: [
      { icon: TrendingUp, text: "Work across {pages} landing pages in {areas} cities and areas, with 320+ projects and 118 developers." },
      { icon: Check, text: "Add property pages, and find and fix errors as they appear." },
      { icon: Check, text: "Check pages for duplicates and resolve them." },
      { icon: Check, text: "Replace sold condo listings with the matching condo building page." },
      { icon: Check, text: "Redirect pre-construction pages with 301 redirects." },
      { icon: Check, text: "Optimize condo pages for SEO: H1 headings, meta titles, meta descriptions and blog pages (100+ content pages, 35,000+ content views)." },
    ],
  },
  {
    title: "Full-Stack Developer",
    tab: "Personal Projects",
    company: "Personal Projects",
    icon: Code2,
    period: "2024 – Present",
    location: "Remote",
    current: false,
    description:
      "Building and maintaining web applications end to end, from UI to API to database.",
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "AI Generation", "Firebase", "Tailwind CSS"],
    achievements: [
      { icon: Award, text: "Penlix — AI content SaaS built with AI generation and RAG, generating and exporting marketing content." },
      { icon: TrendingUp, text: "Qarz-e-Hasna — interest-free loan application platform." },
      { icon: Users, text: "E-Digi-Shop — Firebase-backed e-commerce site." },
      { icon: Code2, text: "Blogging Web: write, manage and update your own blog posts with login, built with JavaScript and Firebase." },
      { icon: GraduationCap, text: "Trained at Saylani: 10-month Web and Mobile App Development program (Batch-11), Jan – Oct 2024." },
    ],
  },
  {
    title: "BS Computer Science",
    tab: "Education",
    company: "FUUAST, Karachi",
    icon: GraduationCap,
    period: "Feb 2023 – Feb 2027",
    location: "Karachi, Pakistan",
    current: false,
    description:
      "Building a foundation in software development, data structures and computer science principles.",
    technologies: ["Data Structures", "Algorithms", "Programming Fundamentals"],
    achievements: [
      { icon: Check, text: "Intermediate (Pre-Medical) — Jinnah Govt College, Karachi (2020–2022)." },
      { icon: Check, text: "Matriculation — Iqra Hufaz Boys Secondary School (2018–2020)." },
      { icon: Check, text: "Hifz-e-Quran — completed full memorization of the Holy Quran." },
    ],
  },
  {
    title: "Multi Cloud Data Engineering",
    company: "Saylani IT Training Programme (Batch-3)",
    icon: Cloud,
    period: "Aug 2025 – May 2026",
    current: false,
    description: "Nine-month Multi Cloud Data Engineering training program, with a certificate issued by Saylani Welfare International Trust.",
    technologies: [],
    achievements: [
      { icon: Check, text: "Completed the full 9-month program (certificate no. SMIT/2025/MCDE/B3/465811)." },
    ],
  },
  {
    title: "Blockchain & Solidity",
    company: "Saylani Mass IT Training Programme (SMIT)",
    icon: Link,
    period: "2026 – Present",
    location: "Karachi, Pakistan",
    current: false,
    description:
      "Learning blockchain development — Solidity, smart contracts and token standards, building and deploying on the Sepolia testnet.",
    technologies: ["Solidity", "OpenZeppelin", "ERC20", "ERC721", "Ethers.js", "Foundry", "Sepolia"],
    achievements: [
      { icon: Check, text: "Faizy Token (FAIZY) — ERC20 token built with OpenZeppelin, deployed on Sepolia." },
      { icon: Check, text: "LearnERC721 + TokenToNFT (Kirdar) — swap 5 FAIZY for 1 NFT." },
      { icon: Check, text: "Chainlink VRF Lottery — 4 raffle contracts on Sepolia (VRF v2.5)." },
      { icon: Check, text: "EIP-191 / EIP-712 signing — currently learning." },
    ],
  },
  {
    title: "Learning in Public",
    company: "30 Days of Data Engineering (LinkedIn)",
    icon: TrendingUp,
    period: "2025 – Present",
    location: "Remote",
    current: false,
    description:
      "Public build log documenting an end-to-end pipeline: API → Kinesis Firehose → Lambda → S3 → Snowflake → Snowpark → Streamlit dashboard.",
    technologies: ["AWS Kinesis", "Snowflake", "Snowpark", "Apache Airflow", "Streamlit"],
    achievements: [
      { icon: Check, text: "4,000+ impressions in a single day on the series." },
      { icon: Check, text: "Consistent posting cadence with daily engagement on data engineering content." },
    ],
  },
]

export default function Experience() {
  const [active, setActive] = useState(0)
  const [pages, setPages] = useState(null)
  const [areas, setAreas] = useState(null)
  const job = TIMELINE[active]

  useEffect(() => {
    fetch("/api/property-mesh-pages")
      .then((r) => r.json())
      .then((d) => {
        if (d.live && Number.isInteger(d.pages) && d.pages > 0) setPages(d.pages)
        if (d.live && Number.isInteger(d.areas) && d.areas > 0) setAreas(d.areas)
      })
      .catch(() => {})
  }, [])

  const fillPages = (text) =>
    text
      .replace("{pages} ", pages ? `${pages.toLocaleString("en-US")} ` : "")
      .replace("{areas} ", areas ? `${areas} ` : "")

  return (
    <section id="experience" className="py-16 px-6 bg-surface/40">
      <div className="container mx-auto">
        <div className="mb-12 max-w-2xl">
          <p className="font-display text-xs text-amber mb-3 section-eyebrow">02 / experience</p>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-ink mb-4">
            Where the time&apos;s gone
          </h2>
          <p className="text-ink-muted text-lg leading-relaxed">
            Education, certifications, and the projects that taught me the most.
          </p>
        </div>

        <div className="w-full grid md:grid-cols-[220px_1fr] gap-6">
          {/* Tab list */}
          <div role="tablist" aria-label="Experience" className="flex md:flex-col gap-2 overflow-x-auto md:overflow-visible pb-2 md:pb-0">
            {TIMELINE.map((t, i) => (
              <button
                key={i}
                role="tab"
                aria-selected={active === i}
                onClick={() => setActive(i)}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg text-left shrink-0 md:shrink transition-colors border ${
                  active === i
                    ? "bg-amber/10 border-amber/40 text-ink"
                    : "bg-surface border-line text-ink-muted hover:text-ink hover:border-amber/20"
                }`}
              >
                <t.icon className={`w-4 h-4 shrink-0 ${active === i ? "text-amber" : ""}`} />
                <span className="font-display text-xs whitespace-nowrap md:whitespace-normal">{t.tab || t.title}</span>
              </button>
            ))}
          </div>

          {/* Active detail panel */}
          <div>
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
              >
                <Card className={`bg-surface border-line ${job.current ? "ring-1 ring-amber/30" : ""}`}>
                  <CardContent className="p-6">
                    {job.current && (
                      <span className="inline-block mb-3 text-xs font-display text-amber bg-amber/10 px-2 py-1 rounded">
                        current
                      </span>
                    )}
                    <div className="flex items-start gap-3 mb-3">
                      <div className="w-10 h-10 rounded-lg bg-surface-2 border border-line flex items-center justify-center shrink-0">
                        <job.icon className="w-5 h-5 text-amber" />
                      </div>
                      <div>
                        <h3 className="font-display font-semibold text-ink">{job.title}</h3>
                        <p className="text-sm text-react">{job.company}</p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-3 text-xs text-ink-muted mb-4">
                      <span className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5" /> {job.period}
                      </span>
                      {job.location && (
                        <span className="flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5" /> {job.location}
                        </span>
                      )}
                    </div>

                    <p className="text-sm text-ink-muted leading-relaxed mb-4">{job.description}</p>

                    <div className="space-y-2 mb-4">
                      {job.achievements.map(({ icon: Icon, text }, i) => (
                        <div key={i} className="flex items-start gap-2.5 text-sm text-ink-muted">
                          <Icon className="w-4 h-4 text-amber mt-0.5 shrink-0" />
                          <span>{fillPages(text)}</span>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {job.technologies.map((tech) => (
                        <Badge
                          key={tech}
                          variant="secondary"
                          className="bg-surface-2 text-ink-muted border border-line font-display text-[11px] font-normal"
                        >
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
