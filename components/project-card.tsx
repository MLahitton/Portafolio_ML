"use client"

import { useState } from "react"
import { ExternalLink, Folder, ChevronRight } from "lucide-react"

interface ProjectCardProps {
  title: string
  description: string
  tech: string[]
  viewLabel: string
  link?: string
}

export function ProjectCard({ title, description, tech, viewLabel, link }: ProjectCardProps) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <div
      className="terminal-border bg-card/30 backdrop-blur-sm rounded-lg overflow-hidden group hover:box-glow transition-all duration-300"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Card Header */}
      <div className="flex items-center gap-2 px-4 py-3 bg-secondary/30 border-b border-border">
        <Folder className="w-4 h-4 text-primary" />
        <span className="font-mono text-sm text-foreground truncate">{title}</span>
      </div>

      {/* Card Content */}
      <div className="p-4 sm:p-6">
        <p className="font-mono text-sm text-muted-foreground leading-relaxed mb-4 line-clamp-4">
          {description}
        </p>

        {/* Tech Stack */}
        <div className="flex flex-wrap gap-2 mb-4">
          {tech.map((item, index) => (
            <span
              key={index}
              className="px-2 py-1 font-mono text-xs border border-border rounded text-muted-foreground hover:border-primary hover:text-primary transition-colors"
            >
              {item}
            </span>
          ))}
        </div>

        {/* View Project Link */}
        {link ? (
          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-mono text-sm text-primary hover:glow-subtle transition-all group/link"
          >
            <ChevronRight
              className={`w-4 h-4 transition-transform ${isHovered ? "translate-x-1" : ""}`}
            />
            <span>{viewLabel}</span>
            <ExternalLink className="w-3 h-3 opacity-0 group-hover/link:opacity-100 transition-opacity" />
          </a>
        ) : (
          <div className="inline-flex items-center gap-2 font-mono text-sm text-muted-foreground">
            <ChevronRight className="w-4 h-4" />
            <span className="opacity-50">{viewLabel}</span>
          </div>
        )}
      </div>

      {/* Scanline Effect on Hover */}
      {isHovered && (
        <div className="absolute inset-0 pointer-events-none opacity-20">
          <div className="w-full h-full bg-gradient-to-b from-transparent via-primary/10 to-transparent animate-pulse" />
        </div>
      )}
    </div>
  )
}
