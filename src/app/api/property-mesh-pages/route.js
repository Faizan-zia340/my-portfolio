import { NextResponse } from "next/server"

// Exact live count of Property Mesh SEO landing pages, read from the
// public sitemap. Cached for an hour, so visitors never wait on it
// and Property Mesh gets at most one sitemap read per hour from here.
const FALLBACK = 3228 // counted from the sitemap on 2026-12-31
const HOUR = 3600

// Run per request; the sitemap reads below stay cached for an hour.
// A static route cached the fallback when the build-time read failed.
export const dynamic = "force-dynamic"
export const maxDuration = 60

async function getText(url) {
  // Property Mesh answers 503 when hit too hard, so retry gently.
  for (let attempt = 0; attempt < 3; attempt++) {
    const res = await fetch(url, {
      next: { revalidate: HOUR },
      headers: { "user-agent": "Mozilla/5.0 (compatible; faizan.dev stats)" },
    })
    if (res.ok) return res.text()
    if (res.status !== 503 && res.status !== 429) {
      throw new Error(`sitemap ${res.status}`)
    }
    await new Promise((r) => setTimeout(r, 1000 * (attempt + 1)))
  }
  throw new Error("sitemap 503 after retries")
}

async function mapPool(items, size, fn) {
  const out = new Array(items.length)
  let next = 0
  await Promise.all(
    Array.from({ length: size }, async () => {
      while (next < items.length) {
        const i = next++
        out[i] = await fn(items[i])
      }
    })
  )
  return out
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

    // Four at a time: all 70 at once got a 503 from Property Mesh.
    const all = await mapPool(files, 4, getText)
    const pages = all.reduce((sum, xml) => sum + xml.split("<loc>").length - 1, 0)
    // One sitemap file per city or area, plus an other file.
    const areas = files.filter((f) => !f.endsWith("seo-landing-other.xml")).length
    if (pages < 1000 || pages > 50000) throw new Error("count out of range")

    return NextResponse.json(
      { pages, areas, live: true },
      { headers: { "Cache-Control": `public, s-maxage=${HOUR}, stale-while-revalidate=${HOUR}` } }
    )
  } catch (err) {
    return NextResponse.json({
      pages: FALLBACK,
      live: false,
      error: String(err && err.message ? err.message : err),
    })
  }
}
