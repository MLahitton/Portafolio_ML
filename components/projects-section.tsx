"use client"

import { useI18n } from "@/lib/i18n"
import { ProjectCard } from "./project-card"

export function ProjectsSection() {
  const { t } = useI18n()

  // Project links - you can update these with actual links
  const projectLinks: Record<string, string | undefined> = {
    "Proyecto-ABC-School": "https://github.com/MLahitton/Proyecto-ABC-School",
    "ABC-School Project": "https://github.com/MLahitton/Proyecto-ABC-School",
    "Asistente de Automatización": undefined,
    "Automation Assistant": undefined,
    "Luxtime": "https://github.com/MLahitton/Luxtime",
  }

  return (
    <section id="projects" className="py-20 px-4 bg-secondary/10">
      <div className="max-w-5xl mx-auto">
        <h2 className="font-mono text-2xl sm:text-3xl font-bold text-primary glow-subtle mb-8">
          {t.projects.title}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {t.projects.items.map((project, index) => (
            <ProjectCard
              key={index}
              title={project.title}
              description={project.description}
              tech={project.tech}
              viewLabel={t.projects.viewProject}
              link={projectLinks[project.title]}
            />
          ))}
        </div>

        {/* Add more projects hint */}
        <div className="mt-8 text-center">
          <p className="font-mono text-sm text-muted-foreground">
            <span className="text-primary">{"// "}</span>
            More projects coming soon...
          </p>
        </div>
      </div>
    </section>
  )
}
