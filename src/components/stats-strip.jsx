const STATS = [
  { value: "3,500+", label: "landing pages at Property Mesh" },
  { value: "45", label: "cities covered at Property Mesh" },
  { value: "7", label: "cloud data pipelines built" },
  { value: "4", label: "web apps live" },
]

export default function StatsStrip() {
  return (
    <section aria-label="At a glance" className="px-6 pt-12">
      <div className="container mx-auto">
        <dl className="grid grid-cols-2 md:grid-cols-4 gap-px max-w-3xl mx-auto rounded-lg overflow-hidden border border-line bg-line">
          {STATS.map(({ value, label }) => (
            <div key={label} className="bg-surface p-5 flex flex-col-reverse">
              <dt className="text-xs text-ink-muted mt-1">{label}</dt>
              <dd className="font-display text-2xl font-bold text-ink">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
