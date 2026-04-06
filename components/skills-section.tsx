"use client"

import { useI18n } from "@/lib/i18n"
import { Code2, Wrench, Database, Award } from "lucide-react"

export function SkillsSection() {
  const { t } = useI18n()

  const categoryIcons = [Code2, Wrench, Database, Award]

  return (
    <section id="skills" className="py-20 px-4">
      <div className="max-w-5xl mx-auto">
        <h2 className="font-mono text-2xl sm:text-3xl font-bold text-primary glow-subtle mb-8">
          {t.skills.title}
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {t.skills.categories.map((category, categoryIndex) => {
            const Icon = categoryIcons[categoryIndex] || Code2

            return (
              <div
                key={categoryIndex}
                className="terminal-border bg-card/30 backdrop-blur-sm rounded-lg p-6 hover:box-glow transition-all duration-300"
              >
                <div className="flex items-center gap-3 mb-4">
                  <Icon className="w-5 h-5 text-primary" />
                  <h3 className="font-mono text-lg font-semibold text-foreground">
                    {category.name}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {category.items.map((skill, skillIndex) => (
                    <span
                      key={skillIndex}
                      className="px-3 py-1.5 font-mono text-xs border border-border rounded-md bg-secondary/30 text-muted-foreground hover:border-primary hover:text-primary hover:bg-primary/10 transition-all cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )
          })}
        </div>

        {/* Skill Progress Visualization */}
        <div className="mt-12 terminal-border bg-card/30 backdrop-blur-sm rounded-lg p-6">
          <h3 className="font-mono text-sm text-muted-foreground mb-4">
            {">"} system.skills.primary
          </h3>

          <div className="space-y-4">
            {[
              { name: "C# / .NET", level: 85 },
              { name: "Python", level: 80 },
              { name: "JavaScript/HTML/CSS", level: 75 },
              { name: "Data Analysis", level: 70 },
              { name: "Machine Learning", level: 65 },
            ].map((skill, index) => (
              <div key={index} className="space-y-1">
                <div className="flex justify-between font-mono text-xs">
                  <span className="text-foreground">{skill.name}</span>
                  <span className="text-muted-foreground">{skill.level}%</span>
                </div>
                <div className="h-2 bg-secondary rounded-full overflow-hidden">
                  <div
                    className="h-full bg-primary rounded-full transition-all duration-1000 ease-out"
                    style={{
                      width: `${skill.level}%`,
                      boxShadow: "0 0 10px var(--terminal-glow)",
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
