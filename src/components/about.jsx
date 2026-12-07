"use client"

import { motion } from "framer-motion"
import { Code2, Briefcase, GraduationCap, Award } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const PILLARS = [
  { icon: Code2, title: "Clean code", desc: "Writing maintainable, scalable solutions", color: "text-node" },
  { icon: Briefcase, title: "Business focus", desc: "Aligning tech with real business goals", color: "text-react" },
  { icon: GraduationCap, title: "Always learning", desc: "Staying current with the stack's ecosystem", color: "text-amber" },
  { icon: Award, title: "Quality delivery", desc: "Shipping projects that hold up", color: "text-node" },
]

export default function About() {
  return (
    <section id="about" className="py-28 px-6">
      <div className="container mx-auto">
        <div className="mb-16 max-w-2xl">
          <p className="font-display text-xs text-amber mb-3 section-eyebrow">01 / about</p>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-ink mb-4">
            Currently building, always learning
          </h2>
          <p className="text-ink-muted text-lg leading-relaxed">
            A Computer Science student who prefers shipping over theorizing — most of what I know
            came from building real, working apps end to end.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <p className="text-ink-muted leading-relaxed">
              Full-Stack Developer at Property Mesh and Computer Science student working across two
              tracks: MERN web apps (React, Node.js, MongoDB, Supabase) and cloud data engineering
              (Snowflake, Kafka, Airflow, AWS). I build things end to end — from the UI and API down
              to the pipeline that feeds the data.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-lg border border-line bg-surface/60 hover:border-amber/50 transition-colors">
                <h3 className="font-display font-semibold text-ink text-sm mb-1">Education</h3>
                <p className="text-ink-muted text-sm">BS Computer Science</p>
                <p className="text-xs text-ink-muted">FUUAST, Karachi · Nov 2022 – Feb 2027</p>
              </div>
              <div className="p-4 rounded-lg border border-line bg-surface/60 hover:border-amber/50 transition-colors">
                <h3 className="font-display font-semibold text-ink text-sm mb-1">Focus</h3>
                <p className="text-ink-muted text-sm">Personal projects</p>
                <p className="text-xs text-ink-muted">Full-stack web apps &amp; cloud data pipelines</p>
              </div>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {PILLARS.map(({ icon: Icon, title, desc, color }, index) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
              >
                <Card className="bg-surface border-line hover:border-amber/40 card-lift h-full">
                  <CardContent className="p-6">
                    <Icon className={`w-6 h-6 ${color} mb-4`} />
                    <h3 className="font-display font-semibold text-ink mb-2 text-sm">{title}</h3>
                    <p className="text-sm text-ink-muted">{desc}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
