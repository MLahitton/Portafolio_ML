"use client"

import { useI18n } from "@/lib/i18n"
import { User, Code, Lightbulb, Users } from "lucide-react"

export function AboutSection() {
  const { t } = useI18n()

  const highlights = [
    { icon: Code, label: "C# / .NET" },
    { icon: User, label: "Bioengineering" },
    { icon: Users, label: "Team Leader" },
    { icon: Lightbulb, label: "Innovation" },
  ]

  return (
    <section id="about" className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <h2 className="font-mono text-2xl sm:text-3xl font-bold text-primary glow-subtle mb-8">
          {t.about.title}
        </h2>

        <div className="terminal-border bg-card/30 backdrop-blur-sm rounded-lg p-6 sm:p-8">
          <div className="space-y-4 font-mono text-sm text-foreground/90 leading-relaxed">
            {t.about.description.map((paragraph, index) => (
              <p key={index} className="flex gap-2">
                <span className="text-primary shrink-0">{">"}</span>
                <span>{paragraph}</span>
              </p>
            ))}
          </div>

          {/* Highlight Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8">
            {highlights.map((item, index) => (
              <div
                key={index}
                className="flex flex-col items-center gap-2 p-4 border border-border rounded-lg hover:border-primary hover:box-glow transition-all group"
              >
                <item.icon className="w-6 h-6 text-muted-foreground group-hover:text-primary transition-colors" />
                <span className="font-mono text-xs text-muted-foreground group-hover:text-foreground transition-colors text-center">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
