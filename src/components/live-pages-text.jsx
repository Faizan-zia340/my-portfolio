"use client"

import { useEffect, useState } from "react"

// Fills {pages} with the live Property Mesh landing page count from
// the same source as the stats and Experience sections. Without a
// live count the number is left out instead of showing a stale one.
export default function LivePagesText({ text }) {
  const [pages, setPages] = useState(null)

  useEffect(() => {
    if (!text.includes("{pages}")) return
    fetch("/api/property-mesh-pages")
      .then((r) => r.json())
      .then((d) => {
        if (d.live && Number.isInteger(d.pages) && d.pages > 0) setPages(d.pages)
      })
      .catch(() => {})
  }, [text])

  return <>{text.replace("{pages} ", pages ? `${pages.toLocaleString("en-US")} ` : "")}</>
}
