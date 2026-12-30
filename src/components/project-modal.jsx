"use client"

import dynamic from "next/dynamic"
import Link from "next/link"
import { X, Github, ArrowRight, Rotate3d } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

const FlowDiagram3D = dynamic(() => import("@/components/3d/flow-diagram"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center text-ink-muted text-sm">
      Loading diagram...
    </div>
  ),
})

export default function ProjectModal({ project, onClose }) {
  if (!project) return null

  return (
    <div
      className="fixed inset-0 z-50 bg-void/90 backdrop-blur-sm flex items-center justify-center px-4 py-8"
      onClick={onClose}
    >
      <div
        className="bg-surface border border-line rounded-lg w-full max-w-3xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between p-5 border-b border-line">
          <div>
            <h3 className="font-display font-semibold text-ink text-lg">{project.title}</h3>
            <p className="text-sm text-ink-muted mt-1">{project.description}</p>
          </div>
          <button onClick={onClose} aria-label="Close" className="text-ink-muted hover:text-ink shrink-0 ml-4">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5">
          <div className="flex items-center gap-2 text-xs text-ink-muted mb-3 font-display">
            <Rotate3d className="w-3.5 h-3.5 text-amber" />
            drag to rotate · scroll to zoom
          </div>

          <div className="w-full aspect-video rounded-lg border border-line bg-surface-2 grid-backdrop-full overflow-hidden">
            <FlowDiagram3D nodes={project.architecture.nodes} edges={project.architecture.edges} className="w-full h-full" />
          </div>

          <div className="flex flex-wrap gap-2 mt-5">
            {project.technologies.map((tech) => (
              <Badge
                key={tech}
                variant="secondary"
                className="bg-surface-2 text-ink-muted border border-line font-display text-[11px] font-normal"
              >
                {tech}
              </Badge>
            ))}
          </div>

          <div className="flex items-center gap-3 mt-6">
            {project.github && (
              <Button asChild variant="outline" size="sm" className="border-line text-ink-muted hover:text-ink hover:bg-surface-2">
                <a href={project.github} target="_blank" rel="noopener noreferrer">
                  <Github className="w-4 h-4 mr-2" />
                  Code
                </a>
              </Button>
            )}
            {project.caseStudy && (
              <Button asChild variant="outline" size="sm" className="border-line text-ink-muted hover:text-ink hover:bg-surface-2">
                <Link href={`/projects/${project.caseStudy}`}>Case study</Link>
              </Button>
            )}
            {project.live && (
              <Button asChild size="sm" className="bg-amber text-void hover:bg-amber/90 group">
                <a href={project.live} target="_blank" rel="noopener noreferrer">
                  Live
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </a>
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
