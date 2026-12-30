"use client"

import { motion } from "framer-motion"
import { Code2, Server, Wrench, Cloud } from "lucide-react"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"

const WEB_APPS = ["Penlix", "Qarz-e-Hasna", "E-Digi-Shop"]

const SKILL_GROUPS = [
  {
    category: "Frontend",
    icon: Code2,
    color: "text-react",
    skills: [
      { name: "React", used: [...WEB_APPS, "SMIT-LMS"] },
      { name: "Tailwind CSS", used: WEB_APPS },
      { name: "Framer Motion", used: ["Penlix", "Qarz-e-Hasna", "E-Digi-Shop", "This portfolio"] },
      { name: "Next.js", used: ["This portfolio"] },
      { name: "JavaScript", used: ["Blogging Web", "SMIT-LMS"] },
    ],
  },
  {
    category: "Backend & Database",
    icon: Server,
    color: "text-node",
    skills: [
      { name: "Node.js & Express", used: ["Penlix", "Qarz-e-Hasna"] },
      { name: "MongoDB", used: ["Penlix", "Qarz-e-Hasna"] },
      { name: "Firebase", used: ["E-Digi-Shop", "Blogging Web"] },
      { name: "Frontend and Backend Development", used: ["Property Mesh", "KUCIP"] },
    ],
  },
  {
    category: "Cloud & Data Engineering",
    icon: Cloud,
    color: "text-cde",
    skills: [
      { name: "Snowflake", used: ["Snowflake SCD", "Pakistan Weather", "Currency Exchange"] },
      { name: "AWS (S3, Lambda, Glue, Redshift, EC2)", used: ["Glue + Redshift ETL", "Pakistan Weather", "Currency Exchange", "Kafka Stock Market", "IoT Migration"] },
      { name: "Apache Kafka", used: ["Kafka Stock Market"] },
      { name: "Apache Airflow", used: ["Weather ETL (Airflow + Docker)"] },
    ],
  },
  {
    category: "Tools",
    icon: Wrench,
    color: "text-amber",
    skills: [
      { name: "Git & GitHub", used: ["Every project"] },
      { name: "Vercel", used: [...WEB_APPS, "Blogging Web", "SMIT-LMS"] },
      { name: "Docker", used: ["Weather ETL (Airflow + Docker)", "Snowflake SCD"] },
      { name: "Replit", used: ["Property Mesh", "Penlix"] },
      { name: "CMS and Technical SEO", used: ["Property Mesh"] },
    ],
  },
]

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6 bg-surface/40">
      <div className="container mx-auto">
        <div className="mb-12 max-w-2xl">
          <p className="font-display text-xs text-amber mb-3 section-eyebrow">04 / skills</p>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-ink mb-4">
            Skills, and where I used them
          </h2>
          <p className="text-ink-muted text-lg leading-relaxed">
            Each skill names where I used it.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SKILL_GROUPS.map(({ category, icon: Icon, color, skills }, index) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
            >
              <Card className="bg-surface border-line hover:border-amber/30 card-lift h-full">
                <CardHeader className="pb-2">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-surface-2 border border-line flex items-center justify-center">
                      <Icon className={`w-5 h-5 ${color}`} />
                    </div>
                    <CardTitle className="font-display text-ink text-base">{category}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="pt-4">
                  <ul className="space-y-4">
                    {skills.map(({ name, used }) => (
                      <li key={name}>
                        <p className="text-sm text-ink">{name}</p>
                        <p className="text-xs text-ink-muted mt-0.5">{used.join(" · ")}</p>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
