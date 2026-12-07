"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { MapPin, Briefcase, GraduationCap } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

export default function IntroCard() {
  return (
    <section className="px-6 -mt-6 relative z-10">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.45 }}
        >
          <Card className="bg-surface border-line max-w-3xl mx-auto overflow-hidden">
            <CardContent className="p-0 flex flex-col sm:flex-row items-stretch">
              <div className="relative w-full sm:w-48 h-56 sm:h-auto shrink-0">
                <Image
                  src="/images/profile.jpg"
                  alt="Muhammad Faizan Zia"
                  fill
                  sizes="(max-width: 640px) 100vw, 192px"
                  className="object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t sm:bg-gradient-to-r from-surface via-transparent to-transparent sm:from-surface sm:via-transparent sm:to-transparent opacity-40 sm:opacity-0" />
              </div>

              <div className="p-6 flex-1 flex flex-col justify-center">
                <p className="font-display font-semibold text-amber text-sm mb-2 section-eyebrow">
                  Full-Stack &amp; Cloud Data Engineer
                </p>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-ink-muted mb-3">
                  <span className="flex items-center gap-1.5">
                    <Briefcase className="w-3.5 h-3.5 text-amber" /> Full-Stack Developer, Property Mesh
                  </span>
                  <span className="flex items-center gap-1.5">
                    <GraduationCap className="w-3.5 h-3.5 text-amber" /> BS Computer Science, FUUAST
                  </span>
                  <span className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-amber" /> Karachi, Pakistan
                  </span>
                </div>
                <p className="text-sm text-ink-muted leading-relaxed">
                  Building across two tracks — MERN web apps and cloud data pipelines — while
                  finishing a Computer Science degree. I like shipping things that work end to end,
                  not just demo well.
                </p>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  )
}
