import { CASE_STUDIES } from "@/data/case-studies"

export default function sitemap() {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "https://my-portfolio-six-gamma-83.vercel.app"
  return [
    { url: base, lastModified: new Date(), changeFrequency: "monthly", priority: 1 },
    ...CASE_STUDIES.map((c) => ({
      url: `${base}/projects/${c.slug}`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.7,
    })),
  ]
}
