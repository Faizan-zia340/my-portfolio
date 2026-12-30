"use client"

import { useEffect, useState } from "react"

export default function ProjectReviews({ project }) {
  const slug = project.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")
  const [open, setOpen] = useState(false)
  const [reviews, setReviews] = useState([])
  const [available, setAvailable] = useState(true)
  const [form, setForm] = useState({ name: "", email: "", rating: 5, message: "", website: "" })
  const [note, setNote] = useState("")

  useEffect(() => {
    if (!open) return
    fetch(`/api/reviews?project=${slug}`)
      .then(async (r) => {
        const d = await r.json().catch(() => ({}))
        if (!r.ok) throw new Error(d.error || "unavailable")
        setReviews(d.reviews || [])
      })
      .catch(() => setAvailable(false))
  }, [open, slug])

  const submit = async (e) => {
    e.preventDefault()
    try {
      const r = await fetch("/api/reviews", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...form, project: slug, projectTitle: project.title }),
      })
      const d = await r.json().catch(() => ({}))
      if (!r.ok) throw new Error(d.error || "unavailable")
      setNote(d.message || "Thanks. Your review is waiting for approval.")
      setForm({ name: "", email: "", rating: 5, message: "", website: "" })
    } catch {
      setAvailable(false)
    }
  }

  const field = "w-full p-2 rounded bg-surface-2 border border-line text-ink"

  return (
    <div className="mt-4">
      <button onClick={() => setOpen(!open)} className="text-sm text-amber underline">
        Reviews and suggestions
      </button>
      {open && (
        <div className="mt-3 space-y-3 text-left">
          {!available ? (
            <p className="text-sm text-ink-muted">
              Reviews are not available right now. You can email your suggestion to{" "}
              <a className="text-amber underline" href="mailto:ziafaizan340@gmail.com">
                ziafaizan340@gmail.com
              </a>
              .
            </p>
          ) : (
            <>
              {reviews.map((r) => (
                <div key={r.id} className="p-3 rounded border border-line">
                  <p className="font-semibold text-ink">{r.name} · {r.rating}/5</p>
                  <p className="text-sm text-ink-muted">{r.message}</p>
                </div>
              ))}
              {!reviews.length && <p className="text-sm text-ink-muted">No approved reviews yet.</p>}
              <form onSubmit={submit} className="space-y-2">
                <input required placeholder="Your name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={field} />
                <input required type="email" placeholder="Your email (not shown)" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className={field} />
                <select value={form.rating} onChange={(e) => setForm({ ...form, rating: Number(e.target.value) })} className={field}>
                  {[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{n} stars</option>)}
                </select>
                <textarea required placeholder="Review or suggestion" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className={field} />
                <input tabIndex="-1" autoComplete="off" value={form.website} onChange={(e) => setForm({ ...form, website: e.target.value })} className="hidden" aria-hidden="true" />
                <button className="px-4 py-2 rounded bg-amber text-void font-semibold">Submit for approval</button>
                {note && <p className="text-sm text-amber">{note}</p>}
              </form>
            </>
          )}
        </div>
      )}
    </div>
  )
}
