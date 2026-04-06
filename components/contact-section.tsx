"use client"

import { useI18n } from "@/lib/i18n"
import { Mail, Phone, Github, ExternalLink } from "lucide-react"

export function ContactSection() {
  const { t } = useI18n()

  const contactInfo = [
    {
      icon: Mail,
      label: t.contact.email,
      value: "mlahitton16@gmail.com",
      href: "mailto:mlahitton16@gmail.com",
    },
    {
      icon: Phone,
      label: t.contact.phone,
      value: "+57 318 608 1916",
      href: "tel:+573186081916",
    },
  ]

  return (
    <section id="contact" className="py-20 px-4 bg-secondary/10">
      <div className="max-w-4xl mx-auto">
        <h2 className="font-mono text-2xl sm:text-3xl font-bold text-primary glow-subtle mb-4">
          {t.contact.title}
        </h2>

        <p className="font-mono text-sm text-muted-foreground mb-8">{t.contact.subtitle}</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {/* Contact Info Cards */}
          {contactInfo.map((item, index) => (
            <a
              key={index}
              href={item.href}
              className="terminal-border bg-card/30 backdrop-blur-sm rounded-lg p-6 hover:box-glow transition-all duration-300 group"
            >
              <div className="flex items-center gap-4">
                <div className="p-3 bg-secondary/50 rounded-lg group-hover:bg-primary/20 transition-colors">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="font-mono text-xs text-muted-foreground mb-1">{item.label}</p>
                  <p className="font-mono text-sm text-foreground group-hover:text-primary transition-colors">
                    {item.value}
                  </p>
                </div>
              </div>
            </a>
          ))}
        </div>

        {/* GitHub Section - "Conóceme más a fondo" */}
        <div className="mt-8 terminal-border bg-card/30 backdrop-blur-sm rounded-lg p-6 hover:box-glow transition-all duration-300">
          <h3 className="font-mono text-lg font-semibold text-foreground mb-4">
            {t.contact.github}
          </h3>

          <a
            href="https://github.com/MLahitton"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-6 py-3 bg-secondary/50 rounded-lg border border-border hover:border-primary hover:bg-primary/10 transition-all group"
          >
            <Github className="w-6 h-6 text-foreground group-hover:text-primary transition-colors" />
            <div className="text-left">
              <p className="font-mono text-sm text-foreground group-hover:text-primary transition-colors">
                {t.contact.githubLabel}
              </p>
              <p className="font-mono text-xs text-muted-foreground">@MLahitton</p>
            </div>
            <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors ml-2" />
          </a>

          {/* Terminal-style GitHub stats preview */}
          <div className="mt-6 p-4 bg-background/50 rounded-lg font-mono text-xs">
            <p className="text-muted-foreground mb-2">{">"} git log --oneline -5</p>
            <div className="space-y-1 text-foreground/80">
              <p>
                <span className="text-primary">abc1234</span> feat: Added new LMS features
              </p>
              <p>
                <span className="text-primary">def5678</span> fix: Telegram bot automation
              </p>
              <p>
                <span className="text-primary">ghi9012</span> style: Luxtime landing improvements
              </p>
              <p>
                <span className="text-primary">jkl3456</span> docs: Updated project documentation
              </p>
              <p>
                <span className="text-primary">mno7890</span> refactor: Code optimization
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
