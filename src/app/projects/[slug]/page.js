import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, Github, ExternalLink } from "lucide-react"
import { CASE_STUDIES, getCaseStudy } from "@/data/case-studies"
import LivePagesText from "@/components/live-pages-text"

export const dynamicParams = false

export function generateStaticParams() {
  return CASE_STUDIES.map((c) => ({ slug: c.slug }))
}

export function generateMetadata({ params }) {
  const c = getCaseStudy(params.slug)
  if (!c) return {}
  return {
    title: `${c.title}: case study | Muhammad Faizan`,
    description: c.tagline,
    alternates: { canonical: `/projects/${c.slug}` },
  }
}

export default function CaseStudyPage({ params }) {
  const c = getCaseStudy(params.slug)
  if (!c) notFound()

  return (
    <main className="min-h-screen bg-void text-ink">
      <div className="border-b border-line">
        <div className="container mx-auto px-6 py-4">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-sm font-display text-ink-muted hover:text-amber transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to portfolio
          </Link>
        </div>
      </div>

      <article className="container mx-auto px-6 py-16 max-w-3xl">
        <p className="font-display text-xs text-amber mb-3 section-eyebrow">Case study</p>
        <h1 className="text-3xl md:text-4xl font-display font-bold mb-4 text-balance">{c.title}</h1>
        <p className="text-lg text-ink-muted leading-relaxed mb-6">{c.tagline}</p>

        <div className="flex flex-wrap gap-3 mb-8">
          {c.github && (
            <a
              href={c.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-md border border-line text-sm hover:border-amber/50 hover:text-amber transition-colors"
            >
              <Github className="w-4 h-4" /> Code
            </a>
          )}
          {c.live && (
            <a
              href={c.live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-amber text-void text-sm font-semibold hover:bg-amber/90 transition-colors"
            >
              Live demo <ExternalLink className="w-4 h-4" />
            </a>
          )}
        </div>

        <div className="relative w-full aspect-[16/9] rounded-lg overflow-hidden border border-line bg-surface-2 mb-8">
          <Image
            src={c.image}
            alt={c.imageAlt}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 768px"
            className="object-contain"
          />
        </div>

        <dl className="grid gap-6 sm:grid-cols-[120px_1fr] mb-14 text-sm">
          <dt className="font-display text-ink-muted">Status</dt>
          <dd>{c.status}</dd>
          <dt className="font-display text-ink-muted">Stack</dt>
          <dd className="flex flex-wrap gap-2">
            {c.stack.map((s) => (
              <span key={s} className="px-2.5 py-1 rounded-md bg-surface-2 border border-line text-xs font-display text-ink-muted">
                {s}
              </span>
            ))}
          </dd>
        </dl>

        {c.sections.map((s) => (
          <section key={s.heading} className="mb-10">
            <h2 className="text-xl font-display font-semibold mb-4">{s.heading}</h2>
            <ul className="space-y-3 list-disc pl-5 text-ink-muted leading-relaxed marker:text-amber">
              {s.bullets.map((b) => (
                <li key={b}><LivePagesText text={b} /></li>
              ))}
            </ul>
          </section>
        ))}
      </article>
    </main>
  )
}
