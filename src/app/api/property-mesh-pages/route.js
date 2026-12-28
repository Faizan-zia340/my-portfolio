import { NextResponse } from "next/server"

// Exact live count of Property Mesh SEO landing pages, read from the
// public sitemap. Cached for a day, so visitors never wait on it and
// Property Mesh gets at most one sitemap read per day from here.
const FALLBACK = 3179 // counted from the sitemap on 2026-12-28
const DAY = 86400

// Run per request; the sitemap reads below stay cached for a day.
// A static route cached the fallback when the build-time read failed.
export const dynamic = "force-dynamic"
export const maxDuration = 60

async function getText(url) {
  const res = await fetch(url, {
    next: { revalidate: DAY },
    headers: { "user-agent": "Mozilla/5.0 (compatible; faizan.dev stats)" },
  })
  if (!res.ok) throw new Error(`sitemap ${res.status}`)
  return res.text()
}

export async function GET() {
  try {
    const index = await getText("https://propertymesh.ca/sitemap.xml")
    const files = [
      ...index.matchAll(
        /https:\/\/propertymesh\.ca\/sitemap\/seo-landing-[^<]+\.xml/g
      ),
    ].map((m) => m[0])
    if (files.length < 10) throw new Error("sitemap shape changed")

    // All city sitemaps in parallel: batching took over 7 seconds and
    // timed out on Vercel, which is why the fallback kept showing.
    const all = await Promise.all(files.map(getText))
    const pages = all.reduce((sum, xml) => sum + xml.split("<loc>").length - 1, 0)
    if (pages < 1000 || pages > 50000) throw new Error("count out of range")

    return NextResponse.json(
      { pages, live: true },
      { headers: { "Cache-Control": `public, s-maxage=${DAY}, stale-while-revalidate=${DAY}` } }
    )
  } catch (err) {
    return NextResponse.json({
      pages: FALLBACK,
      live: false,
      error: String(err && err.message ? err.message : err),
    })
  }
}
