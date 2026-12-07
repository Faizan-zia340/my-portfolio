"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { ExternalLink, FileText } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import certFiles from "@/data/certificate-files.json"

// Certificate files dropped into /public/certificates (named by the slug
// below, any extension) are picked up automatically at dev/build time.
const fileFor = (slug) => (certFiles[slug] ? `/certificates/${certFiles[slug]}` : null)

const CDE_CERT = {
  slug: "multi-cloud-data-engineering",
  title: "Multi Cloud Data Engineering (Batch-3)",
  issuer: "Saylani Welfare International Trust — IT Training Programme",
  period: "9 months · Aug 2025 – May 2026",
  credentialId: "SMIT/2025/MCDE/B3/465811",
}

const GOOGLE_AI_CERT = {
  slug: "google-ai-professional",
  title: "Google AI Professional Certificate",
  issuer: "Google, via Coursera",
  period: "Completed Nov 2026",
  credentialId: "UJLW17A8JJUD",
}

const SNOWFLAKE_BADGES = [
  {
    title: "Data Warehouse",
    program: "Snowflake Hands-On Essentials",
    image: "/images/certifications/snowflake-data-warehouse.png",
  },
  {
    title: "Data Engineering",
    program: "Snowflake Hands-On Essentials",
    image: "/images/certifications/snowflake-data-engineering.png",
  },
  {
    title: "Data Lake",
    program: "Snowflake Hands-On Essentials",
    image: "/images/certifications/snowflake-data-lake.png",
  },
  {
    title: "Data Applications",
    program: "Snowflake Hands-On Essentials",
    image: "/images/certifications/snowflake-data-applications.png",
  },
  {
    title: "Collaboration & Marketplace",
    program: "Snowflake Hands-On Essentials",
    image: "/images/certifications/snowflake-collaboration-marketplace.png",
    issued: "May 2026",
    credentialUrl: "https://achieve.snowflake.com/9e860321-8520-4b59-be22-8ea1dd841a23",
  },
]

const WEB_CERTS = [
  {
    slug: "web-mobile-app-development",
    title: "Web and Mobile App Development (Batch-11)",
    issuer: "Saylani Mass Training Programme",
    period: "10 months · Jan – Oct 2024",
    credentialId: "SMIT/2024/WMA/B11/214897",
  },
  {
    slug: "javascript-essentials-1",
    title: "JavaScript Essentials 1",
    issuer: "Cisco Networking Academy, via Saylani Welfare",
    period: "Completed 24 May 2025",
  },
  {
    slug: "python-bano-qabil",
    title: "CIT with Introduction to Python",
    issuer: "Bano Qabil Program (Alkhidmat)",
    period: "3 months · Dec 2023 – Mar 2024",
  },
]

function BadgeCard({ cert, index }) {
  const content = (
    <Card className="bg-surface border-line hover:border-amber/40 card-lift h-full group">
      <CardContent className="p-5 flex flex-col items-center text-center">
        <div className="relative w-full aspect-square mb-3">
          <Image
            src={cert.image}
            alt={`${cert.title} — ${cert.program}`}
            fill
            sizes="(max-width: 768px) 45vw, 200px"
            className="object-contain group-hover:scale-105 transition-transform duration-300"
          />
        </div>
        <h4 className="font-display font-semibold text-ink text-sm leading-snug">{cert.title}</h4>
        <p className="text-xs text-ink-muted mt-1">{cert.program}</p>
        {cert.issued && <p className="text-[11px] text-ink-muted mt-1">Issued {cert.issued}</p>}
        {cert.credentialUrl && (
          <span className="mt-2 inline-flex items-center gap-1 text-[11px] text-amber group-hover:underline">
            Verify <ExternalLink className="w-3 h-3" />
          </span>
        )}
      </CardContent>
    </Card>
  )

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.4, delay: (index % 5) * 0.06 }}
    >
      {cert.credentialUrl ? (
        <a href={cert.credentialUrl} target="_blank" rel="noopener noreferrer" className="block h-full">
          {content}
        </a>
      ) : (
        content
      )}
    </motion.div>
  )
}

function DetailCard({ cert, index, featured = false }) {
  const href = fileFor(cert.slug)
  const thumb = (
    <div className="relative w-full aspect-[3/2] bg-surface-2 overflow-hidden">
      <Image
        src={`/images/certifications/${cert.slug}.jpg`}
        alt={`${cert.title} certificate`}
        fill
        sizes={featured ? "(max-width: 768px) 100vw, 340px" : "(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"}
        className="object-cover group-hover:scale-105 transition-transform duration-500"
      />
    </div>
  )
  return (
    <motion.div
      className="h-full"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
    >
      <Card
        className={`group bg-surface border-line hover:border-amber/40 card-lift h-full overflow-hidden ${
          featured ? "ring-1 ring-amber/30" : ""
        }`}
      >
        <CardContent className={`p-0 h-full ${featured ? "md:grid md:grid-cols-[340px_1fr]" : ""}`}>
          {href ? (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open the ${cert.title} certificate`}
              className="block"
            >
              {thumb}
            </a>
          ) : (
            thumb
          )}
          <div className="p-5 min-w-0 flex flex-col justify-center">
            <h4 className="font-display font-semibold text-ink text-sm leading-snug">{cert.title}</h4>
            <p className="text-sm text-react mt-0.5">{cert.issuer}</p>
            <p className="text-xs text-ink-muted mt-1">{cert.period}</p>
            {cert.credentialId && (
              <p className="font-display text-[11px] text-ink-muted mt-1 break-all">{cert.credentialId}</p>
            )}
            {href && (
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1.5 text-xs text-amber hover:underline"
              >
                <FileText className="w-3.5 h-3.5" />
                View certificate
                <ExternalLink className="w-3 h-3" />
              </a>
            )}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}

export default function Certifications() {
  return (
    <section id="certifications" className="py-28 px-6 bg-surface/40">
      <div className="container mx-auto">
        <div className="mb-16 max-w-2xl">
          <p className="font-display text-xs text-amber mb-3 section-eyebrow">05 / certifications</p>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-ink mb-4">Certifications</h2>
          <p className="text-ink-muted text-lg leading-relaxed">
            A nine-month cloud data engineering program, a Google AI professional certificate,
            Snowflake hands-on badges, and the web and programming courses before them.
          </p>
        </div>

        <h3 className="font-display text-sm text-ink-muted mb-5">Certificates</h3>
        <div className="max-w-4xl mb-6">
          <DetailCard cert={CDE_CERT} index={0} featured />
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mb-14">
          <DetailCard cert={GOOGLE_AI_CERT} index={1} />
          {WEB_CERTS.map((cert, index) => (
            <DetailCard key={cert.slug} cert={cert} index={index + 2} />
          ))}
        </div>

        <h3 className="font-display text-sm text-ink-muted mb-5">Snowflake Hands-On Essentials</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5">
          {SNOWFLAKE_BADGES.map((cert, index) => (
            <BadgeCard key={cert.title} cert={cert} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
